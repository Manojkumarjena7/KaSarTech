import Link from "next/link";
import { Github, Linkedin, Twitter, Mail, Phone, ArrowRight } from "lucide-react";
import { CONTACT, BUSINESS_HOURS, SITE_NAME } from "@/lib/constants";

const productLinks = [
  { label: "Credit Intelligence", href: "/products/credit-intelligence" },
  { label: "Sivam Loan", href: "/products/sivam-loan" },
  { label: "Cafe QR", href: "/products/cafe-qr" },
  { label: "DigiHub", href: "/products/digihub" },
  { label: "AI Testing Platform", href: "/products/ai-testing-platform" },
  { label: "Automation Framework", href: "/products/automation-framework" },
];

const serviceLinks = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "AI Solutions", href: "/services/ai-solutions" },
  { label: "Automation Testing", href: "/services/automation-testing" },
  { label: "SaaS Development", href: "/services/saas-development" },
  { label: "Enterprise Software", href: "/services/enterprise-software" },
  { label: "View All Services", href: "/services" },
];

const resourceLinks = [
  { label: "Case Studies", href: "/case-studies" },
  { label: "Technologies", href: "/technologies" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Downloads", href: "/downloads" },
  { label: "Trust Center", href: "/trust" },
  { label: "Newsletter", href: "/newsletter" },
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-bg-secondary)] border-t border-[var(--color-border)]" role="contentinfo">
      {/* Newsletter Strip */}
      <div className="border-b border-[var(--color-border)] bg-[var(--color-teal-tint)]">
        <div className="container-base py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-[var(--color-text-primary)]">Get insights from KaSar Tech</p>
              <p className="text-sm text-[var(--color-text-secondary)] mt-0.5">Automation, AI, and software — delivered monthly.</p>
            </div>
            <form
              action="/api/subscribe"
              method="post"
              className="flex gap-2 w-full sm:w-auto"
              aria-label="Newsletter signup"
            >
              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                required
                aria-label="Email address"
                className="h-10 px-3.5 rounded-[var(--radius-md)] text-sm bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-teal)] focus:border-transparent w-full sm:w-56 transition-all"
              />
              <button
                type="submit"
                className="h-10 px-4 rounded-[var(--radius-md)] text-sm font-medium bg-[var(--color-brand-teal)] text-white hover:bg-[var(--color-brand-teal-light)] transition-colors shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Columns */}
      <div className="container-base py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6">
          {/* Column 1: Company */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 w-fit" aria-label="KaSar Tech home">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg gradient-teal shrink-0" aria-hidden="true">
                <span className="text-white text-xs font-black">KT</span>
              </span>
              <span className="font-bold text-[var(--color-text-primary)]">{SITE_NAME}</span>
            </Link>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">
              Intelligent software for an AI-first world. We build products that scale.
            </p>
            <div className="flex items-center gap-2 mb-5">
              {[
                { href: CONTACT.linkedin, icon: Linkedin, label: "LinkedIn" },
                { href: CONTACT.github, icon: Github, label: "GitHub" },
                { href: CONTACT.twitter, icon: Twitter, label: "Twitter" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`KaSar Tech on ${label}`}
                  className="h-8 w-8 flex items-center justify-center rounded-[var(--radius-md)] text-[var(--color-text-muted)] hover:text-[var(--color-brand-teal)] hover:bg-[var(--color-bg-tertiary)] transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-1.5 text-xs text-[var(--color-text-muted)]">
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-1.5 hover:text-[var(--color-brand-teal)] transition-colors">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {CONTACT.email}
              </a>
              <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-1.5 hover:text-[var(--color-brand-teal)] transition-colors">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {CONTACT.phone}
              </a>
              <p className="mt-1">{BUSINESS_HOURS}</p>
            </div>
          </div>

          {/* Products */}
          <nav aria-label="Products navigation">
            <p className="text-xs font-semibold text-[var(--color-text-primary)] uppercase tracking-wider mb-3">Products</p>
            <ul className="flex flex-col gap-2">
              {productLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-brand-teal)] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services navigation">
            <p className="text-xs font-semibold text-[var(--color-text-primary)] uppercase tracking-wider mb-3">Services</p>
            <ul className="flex flex-col gap-2">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-brand-teal)] transition-colors flex items-center gap-1 group">
                    {l.label}
                    {l.href === "/services" && <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources */}
          <nav aria-label="Resources navigation">
            <p className="text-xs font-semibold text-[var(--color-text-primary)] uppercase tracking-wider mb-3">Resources</p>
            <ul className="flex flex-col gap-2">
              {resourceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-brand-teal)] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company navigation">
            <p className="text-xs font-semibold text-[var(--color-text-primary)] uppercase tracking-wider mb-3">Company</p>
            <ul className="flex flex-col gap-2">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-brand-teal)] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--color-border)]">
        <div className="container-base py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[var(--color-text-muted)]">
            © {currentYear} {SITE_NAME}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms", href: "/terms" },
              { label: "Cookies", href: "/cookies" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
          <p className="text-xs text-[var(--color-text-muted)]">Made with ♥ in India</p>
        </div>
      </div>
    </footer>
  );
}
