import { NextResponse } from "next/server";
import { subscribeSchema } from "@/lib/validations/subscribe";
import { checkRateLimit, hashIp, getClientIp } from "@/lib/rate-limit";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export const runtime = "edge";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const ipHash = await hashIp(ip);

    const rateLimit = checkRateLimit(`subscribe:${ipHash}`, 5, 60 * 60 * 1000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: "Too many attempts. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const result = subscribeSchema.safeParse(body);

    if (!result.success) {
      const firstError = result.error.issues[0];
      return NextResponse.json(
        { success: false, error: firstError?.message ?? "Invalid email address." },
        { status: 400 }
      );
    }

    const { email, name, source } = result.data;

    const supabase = getSupabaseServerClient();
    if (supabase) {
      const { error } = await supabase
        .from("newsletter_subscribers")
        .upsert({ email, name: name || null, source: source || "unknown", status: "active" }, { onConflict: "email" });

      if (error && error.code !== "23505") {
        return NextResponse.json({ success: false, error: "Could not subscribe. Please try again." }, { status: 500 });
      }
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const fromEmail = process.env.RESEND_FROM_EMAIL ?? "noreply@kasar.tech";
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendApiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: fromEmail,
          to: [email],
          subject: "Welcome to the KaSar Tech Newsletter",
          html: `<p>Hi${name ? ` ${name}` : ""},</p>
            <p>You're subscribed! Expect one thoughtful email a month covering automation insights, AI developments, and product updates from KaSar Tech.</p>
            <p>Best,<br/>The KaSar Tech Team</p>`,
        }),
      }).catch(() => null);
    }

    return NextResponse.json({ success: true, message: "You're subscribed! Check your inbox for a welcome email." });
  } catch {
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
