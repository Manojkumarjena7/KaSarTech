"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, LazyMotion, domAnimation } from "framer-motion";
import { Menu, X, Sun, Moon, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Button } from "@/components/ui/Button";
import { dropdownVariants, mobileMenuVariants } from "@/lib/motion/variants";

const products = [
  { label: "Credit Intelligence", href: "/products/credit-intelligence", desc: "AI credit assessment" },
  { label: "Sivam Loan", href: "/products/sivam-loan", desc: "Loan management" },
  { label: "Cafe QR", href: "/products/cafe-qr", desc: "Digital ordering" },
  { label: "DigiHub", href: "/products/digihub", desc: "Operations platform" },
  { label: "AI Testing Platform", href: "/products/ai-testing-platform", desc: "Coming soon" },
  { label: "Automation Framework", href: "/products/automation-framework", desc: "CI/CD testing" },
];

const services = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "AI Solutions", href: "/services/ai-solutions" },
  { label: "Automation Testing", href: "/services/automation-testing" },
  { label: "SaaS Development", href: "/services/saas-development" },
  { label: "Enterprise Software", href: "/services/enterprise-software" },
  { label: "Cloud & DevOps", href: "/services/cloud-devops" },
  { label: "API Development", href: "/services/api-development" },
  { label: "Mobile Apps", href: "/services/mobile-apps" },
  { label: "UI/UX Design", href: "/services/ui-ux-design" },
  { label: "Consulting", href: "/services/consulting" },
];

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Pricing", href: "/pricing" },
];

interface DropdownProps {
  label: string;
  items: { label: string; href: string; desc?: string }[];
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  parentHref: string;
}

function NavDropdown({ label, items, isOpen, onToggle, onClose, parentHref }: DropdownProps) {
  const pathname = usePathname();
  const isActive = pathname.startsWith(parentHref);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className={cn(
          "flex items-center gap-1 text-sm font-medium transition-colors px-1 py-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-teal)]",
          isActive ? "text-[var(--color-brand-teal)]" : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
        )}
      >
        {label}
        <m.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }} aria-hidden="true">
          <ChevronDown className="h-3.5 w-3.5" />
        </m.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <m.div
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
            className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-xl)] p-2 min-w-[220px] z-50"
            style={{ transformOrigin: "top center" }}
          >
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex flex-col px-3 py-2.5 rounded-[var(--radius-md)] text-sm transition-colors",
                  pathname === item.href
                    ? "bg-[var(--color-teal-tint)] text-[var(--color-brand-teal)]"
                    : "hover:bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]"
                )}
              >
                <span className="font-medium">{item.label}</span>
                {item.desc && <span className="text-xs text-[var(--color-text-muted)] mt-0.5">{item.desc}</span>}
              </Link>
            ))}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function NavbarClient({ siteName }: { siteName: string }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const [previousPathname, setPreviousPathname] = useState(pathname);
  if (previousPathname !== pathname) {
    setPreviousPathname(pathname);
    setMobileOpen(false);
    setOpenDropdown(null);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const toggleDropdown = (name: string) =>
    setOpenDropdown((prev) => (prev === name ? null : name));

  return (
    <LazyMotion features={domAnimation}>
      <div
        className={cn(
          "transition-all duration-300",
          scrolled
            ? "bg-[var(--color-surface-overlay)] backdrop-blur-lg border-b border-[var(--color-border)] shadow-[var(--shadow-sm)]"
            : "bg-transparent"
        )}
      >
        <div className="container-base">
          <nav aria-label="Main navigation" className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 font-bold text-lg text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-teal)] rounded-[var(--radius-sm)]" aria-label="KaSar Tech — Home">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg gradient-teal shrink-0" aria-hidden="true">
                <span className="text-white text-xs font-black tracking-tight">KT</span>
              </span>
              <span className="gradient-text">{siteName}</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              <NavDropdown
                label="Services"
                items={services}
                parentHref="/services"
                isOpen={openDropdown === "services"}
                onToggle={() => toggleDropdown("services")}
                onClose={() => setOpenDropdown(null)}
              />
              <NavDropdown
                label="Products"
                items={products}
                parentHref="/products"
                isOpen={openDropdown === "products"}
                onToggle={() => toggleDropdown("products")}
                onClose={() => setOpenDropdown(null)}
              />
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium px-3 py-2 rounded-[var(--radius-md)] transition-colors",
                    pathname === link.href || pathname.startsWith(link.href)
                      ? "text-[var(--color-brand-teal)]"
                      : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop Right */}
            <div className="hidden lg:flex items-center gap-2">
              <button
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                className="h-9 w-9 flex items-center justify-center rounded-[var(--radius-md)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-teal)]"
              >
                {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </button>
              <Button asChild size="md" variant="primary">
                <Link href="/contact">Start a Project</Link>
              </Button>
            </div>

            {/* Mobile Right */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                className="h-9 w-9 flex items-center justify-center rounded-[var(--radius-md)] text-[var(--color-text-muted)] hover:bg-[var(--color-bg-secondary)] transition-colors"
              >
                {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                className="h-9 w-9 flex items-center justify-center rounded-[var(--radius-md)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="lg:hidden fixed inset-0 top-16 z-40 bg-[var(--color-bg)] overflow-y-auto"
          >
            <div className="container-base py-6 flex flex-col gap-6">
              <section>
                <p className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">Services</p>
                <div className="grid grid-cols-2 gap-1">
                  {services.map((s) => (
                    <Link key={s.href} href={s.href} className="text-sm px-3 py-2 rounded-[var(--radius-md)] hover:bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] transition-colors">
                      {s.label}
                    </Link>
                  ))}
                </div>
              </section>
              <section>
                <p className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">Products</p>
                <div className="flex flex-col gap-1">
                  {products.map((p) => (
                    <Link key={p.href} href={p.href} className="text-sm px-3 py-2.5 rounded-[var(--radius-md)] hover:bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] transition-colors flex items-center justify-between">
                      <span>{p.label}</span>
                      <span className="text-xs text-[var(--color-text-muted)]">{p.desc}</span>
                    </Link>
                  ))}
                </div>
              </section>
              <section className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="text-sm px-3 py-2.5 rounded-[var(--radius-md)] hover:bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] font-medium transition-colors">
                    {link.label}
                  </Link>
                ))}
              </section>
              <div className="pt-2 border-t border-[var(--color-border)]">
                <Button asChild size="lg" className="w-full">
                  <Link href="/contact">Start a Project</Link>
                </Button>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
