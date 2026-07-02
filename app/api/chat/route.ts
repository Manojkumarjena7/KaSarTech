import { NextResponse } from "next/server";
import { buildSystemPrompt } from "@/lib/ai/system-prompt";
import { checkRateLimit, getClientIp, hashIp } from "@/lib/rate-limit";

export const runtime = "edge";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const ipHash = await hashIp(ip);

    const rateLimit = checkRateLimit(`chat:${ipHash}`, 20, 5 * 60 * 1000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { content: "You've sent quite a few messages! Please wait a few minutes, or reach out directly at hello@kasar.tech." },
        { status: 200 }
      );
    }

    const body = await request.json();
    const messages: ChatMessage[] = body.messages ?? [];

    if (messages.length === 0) {
      return NextResponse.json({ content: "Hi! How can I help you learn about KaSar Tech?" });
    }

    const anthropicKey = process.env.ANTHROPIC_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;
    const model = process.env.CHATBOT_MODEL ?? "claude-haiku-4-5";

    const systemPrompt = buildSystemPrompt();

    if (model.startsWith("claude") && anthropicKey) {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": anthropicKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model,
          max_tokens: 400,
          temperature: 0.3,
          system: systemPrompt,
          messages: messages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok) throw new Error("Anthropic API error");
      const data = await res.json();
      const content = data.content?.[0]?.text ?? "I'm sorry, I couldn't process that. Please try again.";
      return NextResponse.json({ content });
    }

    if (openaiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${openaiKey}` },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          max_tokens: 400,
          temperature: 0.3,
          messages: [{ role: "system", content: systemPrompt }, ...messages],
        }),
      });

      if (!res.ok) throw new Error("OpenAI API error");
      const data = await res.json();
      const content = data.choices?.[0]?.message?.content ?? "I'm sorry, I couldn't process that. Please try again.";
      return NextResponse.json({ content });
    }

    // Fallback when no API key is configured
    return NextResponse.json({
      content: "Thanks for your message! Our AI assistant is being configured right now. In the meantime, please reach out to hello@kasar.tech and we'll respond within 24 hours.",
    });
  } catch {
    return NextResponse.json({
      content: "I'm having trouble connecting right now. Please reach out to us directly at hello@kasar.tech.",
    });
  }
}
