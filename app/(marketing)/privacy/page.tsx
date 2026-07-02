import type { Metadata } from "next";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { SITE_URL, CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "KaSar Tech's privacy policy — how we collect, use, and protect your personal data.",
  alternates: { canonical: `${SITE_URL}/privacy` },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <section className="pt-32 pb-20 bg-[var(--color-bg)]">
      <div className="container-base max-w-2xl">
        <SectionLabel className="mb-4">Legal</SectionLabel>
        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-2">Privacy Policy</h1>
        <p className="text-sm text-[var(--color-text-muted)] mb-10">Last updated: June 2025</p>

        <div className="prose-content space-y-8 text-[var(--color-text-secondary)] leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">1. Information We Collect</h2>
            <p>When you use our contact form, newsletter signup, or other forms on this website, we collect: your name, email address, phone number (if provided), company name (if provided), and the content of your message. We also collect anonymised analytics data via Google Analytics 4.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">2. How We Use Your Information</h2>
            <p>We use the information you provide to respond to your inquiries, send newsletter content if you&apos;ve subscribed, and improve our website and services. We do not sell your personal data to third parties under any circumstances.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">3. Data Storage and Security</h2>
            <p>Your data is stored in Supabase (PostgreSQL) with Row Level Security enabled. All data in transit is encrypted via HTTPS/TLS. Data at rest is encrypted using industry-standard AES-256 encryption.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">4. Cookies</h2>
            <p>We use minimal cookies for essential site functionality and anonymised analytics. See our <a href="/cookies" className="text-[var(--color-brand-teal)] hover:underline">Cookie Policy</a> for full details.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">5. Your Rights</h2>
            <p>You may request access to, correction of, or deletion of your personal data at any time by contacting us at {CONTACT.email}. We will respond to all requests within 30 days.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">6. Third-Party Services</h2>
            <p>We use Resend for transactional email, Google Analytics for site analytics, and Vercel for hosting. Each of these providers has their own privacy policy governing data they process on our behalf.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">7. Contact</h2>
            <p>For privacy-related questions, contact us at <a href={`mailto:${CONTACT.email}`} className="text-[var(--color-brand-teal)] hover:underline">{CONTACT.email}</a>.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
