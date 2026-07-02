import type { Metadata } from "next";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { SITE_URL, CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How KaSar Tech uses cookies and similar technologies on our website.",
  alternates: { canonical: `${SITE_URL}/cookies` },
};

export default function CookiesPage() {
  return (
    <section className="pt-32 pb-20 bg-[var(--color-bg)]">
      <div className="container-base max-w-2xl">
        <SectionLabel className="mb-4">Legal</SectionLabel>
        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-2">Cookie Policy</h1>
        <p className="text-sm text-[var(--color-text-muted)] mb-10">Last updated: June 2025</p>

        <div className="space-y-8 text-[var(--color-text-secondary)] leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">What Are Cookies</h2>
            <p>Cookies are small text files stored on your device when you visit a website. They help websites remember information about your visit.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">Cookies We Use</h2>
            <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] mt-4">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                    <th className="text-left px-4 py-3 font-semibold text-[var(--color-text-primary)]">Cookie</th>
                    <th className="text-left px-4 py-3 font-semibold text-[var(--color-text-primary)]">Purpose</th>
                    <th className="text-left px-4 py-3 font-semibold text-[var(--color-text-primary)]">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[var(--color-border)]">
                    <td className="px-4 py-3">kasar-theme</td>
                    <td className="px-4 py-3">Remembers your light/dark mode preference</td>
                    <td className="px-4 py-3">Persistent (localStorage)</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">_ga, _ga_*</td>
                    <td className="px-4 py-3">Google Analytics — anonymised usage statistics</td>
                    <td className="px-4 py-3">Up to 2 years</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">Managing Cookies</h2>
            <p>You can control cookies through your browser settings. Disabling cookies may affect website functionality, including theme preference persistence.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">Contact</h2>
            <p>Questions about our cookie usage can be directed to <a href={`mailto:${CONTACT.email}`} className="text-[var(--color-brand-teal)] hover:underline">{CONTACT.email}</a>.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
