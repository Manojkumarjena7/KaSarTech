"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Phone, Linkedin, MessageSquare, CheckCircle, Clock, ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { CONTACT, BUSINESS_HOURS, RESPONSE_TIME } from "@/lib/constants";

const serviceOptions = [
  { value: "", label: "Select a service..." },
  { value: "web-development", label: "Web & App Development" },
  { value: "ai-solutions", label: "AI Solutions" },
  { value: "automation-testing", label: "Automation Testing" },
  { value: "saas-development", label: "SaaS Development" },
  { value: "enterprise-software", label: "Enterprise Software" },
  { value: "cloud-devops", label: "Cloud & DevOps" },
  { value: "api-development", label: "API Development" },
  { value: "mobile-apps", label: "Mobile Apps" },
  { value: "ui-ux-design", label: "UI/UX Design" },
  { value: "consulting", label: "Technical Consulting" },
  { value: "not-sure", label: "Not Sure Yet" },
];

const budgetOptions = [
  { value: "", label: "Select a range (optional)" },
  { value: "under-50k", label: "Under ₹50,000" },
  { value: "50k-2l", label: "₹50,000 – ₹2,00,000" },
  { value: "2l-10l", label: "₹2,00,000 – ₹10,00,000" },
  { value: "above-10l", label: "Above ₹10,00,000" },
  { value: "discuss", label: "Let's Discuss" },
];

const referralOptions = [
  { value: "", label: "How did you hear about us?" },
  { value: "google", label: "Google Search" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "referral", label: "Referral from someone" },
  { value: "github", label: "GitHub" },
  { value: "other", label: "Other" },
];

const contactFAQ = [
  { question: "What types of projects do you take on?", answer: "We work on web applications, AI-powered features, automation testing, SaaS platforms, mobile apps, and enterprise software. If you're not sure if your project fits, just ask — we'll give you an honest answer." },
  { question: "How long does a typical project take?", answer: "A marketing website typically takes 3–5 weeks. An MVP or web application: 8–12 weeks. Enterprise platforms are scoped individually. Every proposal includes a timeline commitment." },
  { question: "Do you provide ongoing support after delivery?", answer: "Yes. Every project includes a 30-day warranty. After that, we offer monthly maintenance retainers for ongoing support, updates, and new features." },
  { question: "What is your pricing model?", answer: "All projects are fixed-price after a free discovery call. We don't do open-ended hourly billing. You know the cost before we start — no surprises." },
  { question: "Do you work with international clients?", answer: "Yes. We work with clients across India, the UK, the US, and Southeast Asia. We can invoice in INR, USD, or GBP and handle international bank transfers." },
];

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  serviceInterest: string;
  description: string;
  budgetRange: string;
  referralSource: string;
  honeypot: string;
}

const initialState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  serviceInterest: "",
  description: "",
  budgetRange: "",
  referralSource: "",
  honeypot: "",
};

type SubmitStatus = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  function update(field: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (fieldErrors[field]) {
        setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };
  }

  function validate(): boolean {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) errors.fullName = "Name must be at least 2 characters.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = "Please enter a valid email address.";
    if (!form.description.trim() || form.description.trim().length < 30) errors.description = "Please describe your project in at least 30 characters.";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    if (form.honeypot) return;
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setForm(initialState);
      } else {
        setStatus("error");
        setErrorMsg(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="min-h-screen pt-32 pb-16 bg-[var(--color-bg)] flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="h-20 w-20 rounded-full bg-[var(--color-teal-tint)] flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-[var(--color-brand-teal)]" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-3">Message Sent!</h1>
          <p className="text-[var(--color-text-secondary)] mb-6">We&apos;ve received your message and will respond within 24 business hours. Check your email for a confirmation.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="md">
              <Link href="/">Go Home</Link>
            </Button>
            <Button asChild size="md" variant="secondary">
              <Link href="/case-studies">See Our Work</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-10 bg-[var(--color-bg)]">
        <div className="container-base max-w-3xl">
          <SectionLabel className="mb-4">Contact</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text-primary)] mb-4 leading-tight">
            Let&apos;s Build Something<br />
            <span className="gradient-text">Great Together</span>
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)]">{RESPONSE_TIME}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Form */}
            <div className="lg:col-span-2">
              <Card>
                <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6">Tell Us About Your Project</h2>
                <form onSubmit={handleSubmit} noValidate aria-label="Contact form" className="space-y-5">
                  {/* Honeypot */}
                  <input type="text" name="honeypot" value={form.honeypot} onChange={update("honeypot")} className="sr-only" tabIndex={-1} aria-hidden="true" autoComplete="off" />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="fullName" className="text-sm font-medium text-[var(--color-text-primary)]">
                        Full Name <span className="text-red-500" aria-hidden="true">*</span>
                      </label>
                      <input id="fullName" name="fullName" type="text" required value={form.fullName} onChange={update("fullName")}
                        aria-invalid={!!fieldErrors.fullName} aria-describedby={fieldErrors.fullName ? "fullName-error" : undefined}
                        placeholder="Your name"
                        className={`h-10 px-3.5 rounded-[var(--radius-md)] text-sm bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border transition-all placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:border-transparent ${fieldErrors.fullName ? "border-red-400 focus:ring-red-400" : "border-[var(--color-border)] hover:border-[var(--color-border-strong)] focus:ring-[var(--color-brand-teal)]"}`}
                      />
                      {fieldErrors.fullName && <p id="fullName-error" role="alert" className="text-xs text-red-600 dark:text-red-400">⚠ {fieldErrors.fullName}</p>}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-sm font-medium text-[var(--color-text-primary)]">
                        Email <span className="text-red-500" aria-hidden="true">*</span>
                      </label>
                      <input id="email" name="email" type="email" required value={form.email} onChange={update("email")}
                        aria-invalid={!!fieldErrors.email} aria-describedby={fieldErrors.email ? "email-error" : undefined}
                        placeholder="your@email.com"
                        className={`h-10 px-3.5 rounded-[var(--radius-md)] text-sm bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border transition-all placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:border-transparent ${fieldErrors.email ? "border-red-400 focus:ring-red-400" : "border-[var(--color-border)] hover:border-[var(--color-border-strong)] focus:ring-[var(--color-brand-teal)]"}`}
                      />
                      {fieldErrors.email && <p id="email-error" role="alert" className="text-xs text-red-600 dark:text-red-400">⚠ {fieldErrors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="phone" className="text-sm font-medium text-[var(--color-text-primary)]">Phone <span className="text-[var(--color-text-muted)] text-xs font-normal">(optional)</span></label>
                      <input id="phone" name="phone" type="tel" value={form.phone} onChange={update("phone")} placeholder="+91 98765 43210"
                        className="h-10 px-3.5 rounded-[var(--radius-md)] text-sm bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-teal)] focus:border-transparent transition-all placeholder:text-[var(--color-text-muted)]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="company" className="text-sm font-medium text-[var(--color-text-primary)]">Company <span className="text-[var(--color-text-muted)] text-xs font-normal">(optional)</span></label>
                      <input id="company" name="company" type="text" value={form.company} onChange={update("company")} placeholder="Your company name"
                        className="h-10 px-3.5 rounded-[var(--radius-md)] text-sm bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-teal)] focus:border-transparent transition-all placeholder:text-[var(--color-text-muted)]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="serviceInterest" className="text-sm font-medium text-[var(--color-text-primary)]">Service Interested In</label>
                    <select id="serviceInterest" name="serviceInterest" value={form.serviceInterest} onChange={update("serviceInterest")}
                      className="h-10 px-3.5 rounded-[var(--radius-md)] text-sm bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-teal)] focus:border-transparent transition-all appearance-none">
                      {serviceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="description" className="text-sm font-medium text-[var(--color-text-primary)]">
                      Project Description <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <textarea id="description" name="description" required value={form.description} onChange={update("description")}
                      rows={5} placeholder="Tell us about your project, goals, and any technical requirements..."
                      aria-invalid={!!fieldErrors.description} aria-describedby={fieldErrors.description ? "desc-error" : undefined}
                      className={`px-3.5 py-2.5 rounded-[var(--radius-md)] text-sm bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border transition-all resize-none placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:border-transparent ${fieldErrors.description ? "border-red-400 focus:ring-red-400" : "border-[var(--color-border)] hover:border-[var(--color-border-strong)] focus:ring-[var(--color-brand-teal)]"}`}
                    />
                    {fieldErrors.description && <p id="desc-error" role="alert" className="text-xs text-red-600 dark:text-red-400">⚠ {fieldErrors.description}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="budgetRange" className="text-sm font-medium text-[var(--color-text-primary)]">Budget Range <span className="text-[var(--color-text-muted)] text-xs font-normal">(optional)</span></label>
                      <select id="budgetRange" name="budgetRange" value={form.budgetRange} onChange={update("budgetRange")}
                        className="h-10 px-3.5 rounded-[var(--radius-md)] text-sm bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-teal)] focus:border-transparent transition-all appearance-none">
                        {budgetOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="referralSource" className="text-sm font-medium text-[var(--color-text-primary)]">Referral Source</label>
                      <select id="referralSource" name="referralSource" value={form.referralSource} onChange={update("referralSource")}
                        className="h-10 px-3.5 rounded-[var(--radius-md)] text-sm bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-teal)] focus:border-transparent transition-all appearance-none">
                        {referralOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                    </div>
                  </div>

                  {status === "error" && (
                    <div role="alert" className="p-3 rounded-[var(--radius-md)] bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 text-sm text-red-700 dark:text-red-400">
                      ⚠ {errorMsg}
                    </div>
                  )}

                  <Button type="submit" size="lg" className="w-full" isLoading={status === "loading"}>
                    Send Message
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>

                  <p className="text-xs text-[var(--color-text-muted)] text-center">
                    We respond within 24 business hours, Monday to Saturday.
                  </p>
                </form>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              <Card>
                <h3 className="font-bold text-[var(--color-text-primary)] mb-4">Contact Details</h3>
                <div className="space-y-3">
                  <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-brand-teal)] transition-colors group">
                    <div className="h-8 w-8 rounded-[var(--radius-md)] bg-[var(--color-teal-tint)] flex items-center justify-center shrink-0 group-hover:bg-[var(--color-brand-teal)] transition-colors">
                      <Mail className="h-4 w-4 text-[var(--color-brand-teal)] group-hover:text-white transition-colors" aria-hidden="true" />
                    </div>
                    {CONTACT.email}
                  </a>
                  <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-brand-teal)] transition-colors group">
                    <div className="h-8 w-8 rounded-[var(--radius-md)] bg-[var(--color-teal-tint)] flex items-center justify-center shrink-0 group-hover:bg-[var(--color-brand-teal)] transition-colors">
                      <Phone className="h-4 w-4 text-[var(--color-brand-teal)] group-hover:text-white transition-colors" aria-hidden="true" />
                    </div>
                    {CONTACT.phone}
                  </a>
                  <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-brand-teal)] transition-colors group">
                    <div className="h-8 w-8 rounded-[var(--radius-md)] bg-[var(--color-teal-tint)] flex items-center justify-center shrink-0 group-hover:bg-[var(--color-brand-teal)] transition-colors">
                      <MessageSquare className="h-4 w-4 text-[var(--color-brand-teal)] group-hover:text-white transition-colors" aria-hidden="true" />
                    </div>
                    WhatsApp
                  </a>
                  <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-brand-teal)] transition-colors group">
                    <div className="h-8 w-8 rounded-[var(--radius-md)] bg-[var(--color-teal-tint)] flex items-center justify-center shrink-0 group-hover:bg-[var(--color-brand-teal)] transition-colors">
                      <Linkedin className="h-4 w-4 text-[var(--color-brand-teal)] group-hover:text-white transition-colors" aria-hidden="true" />
                    </div>
                    LinkedIn
                  </a>
                </div>
              </Card>

              <Card>
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-4 w-4 text-[var(--color-brand-teal)]" aria-hidden="true" />
                  <h3 className="font-semibold text-sm text-[var(--color-text-primary)]">Business Hours</h3>
                </div>
                <p className="text-sm text-[var(--color-text-secondary)]">{BUSINESS_HOURS}</p>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">{RESPONSE_TIME}</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="contact-faq-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base max-w-2xl">
          <div className="text-center mb-8">
            <SectionLabel align="center" className="mb-4">FAQ</SectionLabel>
            <h2 id="contact-faq-heading" className="text-2xl font-bold text-[var(--color-text-primary)]">
              Common Questions
            </h2>
          </div>
          <Accordion items={contactFAQ} />
        </div>
      </section>
    </>
  );
}
