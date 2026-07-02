import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations/contact";
import { checkRateLimit, hashIp, getClientIp } from "@/lib/rate-limit";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export const runtime = "edge";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const ipHash = await hashIp(ip);

    const rateLimit = checkRateLimit(`contact:${ipHash}`, 3, 60 * 60 * 1000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: "Too many submissions. Please try again in an hour." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      const firstError = result.error.issues[0];
      return NextResponse.json(
        { success: false, error: firstError?.message ?? "Invalid form data." },
        { status: 400 }
      );
    }

    if (result.data.honeypot) {
      // Silently succeed for bots to avoid revealing the honeypot.
      return NextResponse.json({ success: true, message: "Thank you for your message." });
    }

    const { fullName, email, phone, company, serviceInterest, description, budgetRange, referralSource } = result.data;

    const supabase = getSupabaseServerClient();
    if (supabase) {
      await supabase.from("contact_submissions").insert({
        full_name: fullName,
        email,
        phone: phone || null,
        company: company || null,
        service_interest: serviceInterest || null,
        description,
        budget_range: budgetRange || null,
        referral_source: referralSource || null,
        ip_hash: ipHash,
        status: "new",
      });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const toFounders = process.env.RESEND_TO_FOUNDERS;
      const fromEmail = process.env.RESEND_FROM_EMAIL ?? "noreply@kasar.tech";

      // Notify founders
      if (toFounders) {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${resendApiKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: fromEmail,
            to: toFounders.split(","),
            subject: `New Inquiry: ${fullName}${company ? ` (${company})` : ""}`,
            html: `<h2>New Contact Form Submission</h2>
              <p><strong>Name:</strong> ${fullName}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone || "—"}</p>
              <p><strong>Company:</strong> ${company || "—"}</p>
              <p><strong>Service:</strong> ${serviceInterest || "—"}</p>
              <p><strong>Budget:</strong> ${budgetRange || "—"}</p>
              <p><strong>Description:</strong></p>
              <p>${description}</p>`,
          }),
        }).catch(() => null);
      }

      // Auto-reply to submitter
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendApiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: fromEmail,
          to: [email],
          subject: "We've received your message — KaSar Tech",
          html: `<p>Hi ${fullName},</p>
            <p>Thank you for reaching out to KaSar Tech. We've received your message and will respond within 24 business hours.</p>
            <p>Best,<br/>The KaSar Tech Team</p>`,
        }),
      }).catch(() => null);
    }

    return NextResponse.json({ success: true, message: "Thank you! We'll be in touch within 24 hours." });
  } catch {
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again or email us directly." },
      { status: 500 }
    );
  }
}
