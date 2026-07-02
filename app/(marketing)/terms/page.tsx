import type { Metadata } from "next";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { SITE_URL, SITE_NAME, CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for using the KaSar Tech website and engaging our software development services.",
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <section className="pt-32 pb-20 bg-[var(--color-bg)]">
      <div className="container-base max-w-2xl">
        <SectionLabel className="mb-4">Legal</SectionLabel>
        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-2">Terms of Service</h1>
        <p className="text-sm text-[var(--color-text-muted)] mb-10">Last updated: June 2025</p>

        <div className="space-y-8 text-[var(--color-text-secondary)] leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">1. Acceptance of Terms</h2>
            <p>By accessing and using the {SITE_NAME} website, you accept and agree to be bound by these Terms of Service. If you do not agree, please do not use this website.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">2. Services</h2>
            <p>{SITE_NAME} provides software development, automation testing, AI solutions, and related technical services. Specific project terms, deliverables, and pricing are governed by individual service agreements signed separately from these general terms.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">3. Intellectual Property</h2>
            <p>All content on this website — including text, graphics, logos, and product names — is the property of {SITE_NAME} unless otherwise noted. For client projects, intellectual property ownership is governed by the individual project agreement, which typically transfers full code ownership to the client upon final payment.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">4. Limitation of Liability</h2>
            <p>{SITE_NAME} provides this website and its content on an &quot;as is&quot; basis. We make no warranties regarding the completeness, accuracy, or reliability of the website content. Liability for project deliverables is governed by individual service agreements.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">5. Third-Party Links</h2>
            <p>Our website may contain links to third-party websites. We are not responsible for the content or privacy practices of these external sites.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">6. Changes to Terms</h2>
            <p>We reserve the right to update these Terms of Service at any time. Continued use of the website after changes constitutes acceptance of the updated terms.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">7. Governing Law</h2>
            <p>These terms are governed by the laws of India. Any disputes arising from use of this website shall be subject to the jurisdiction of courts in Odisha, India.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">8. Contact</h2>
            <p>For questions about these terms, contact us at <a href={`mailto:${CONTACT.email}`} className="text-[var(--color-brand-teal)] hover:underline">{CONTACT.email}</a>.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
