export const SITE_NAME = "KaSar Tech";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kasar.tech";
export const SITE_TAGLINE = "Intelligent Software for an AI-First World";
export const SITE_DESCRIPTION =
  "KaSar Tech builds AI applications, SaaS platforms, automation testing solutions, and enterprise software that scale.";

export const FOUNDERS = {
  ceo: { name: "Manoj Kumar Jena", role: "Founder & CEO" },
  cofounder: { name: "Bipul Jena", role: "Co-Founder" },
};

export const CONTACT = {
  email: "hello@kasar.tech",
  phone: "+91 00000 00000",
  whatsapp: "https://wa.me/910000000000",
  linkedin: "https://linkedin.com/company/kasar-tech",
  github: "https://github.com/kasar-tech",
  twitter: "https://twitter.com/kasartech",
};

export const BUSINESS_HOURS = "Monday – Saturday, 9 AM – 7 PM IST";
export const RESPONSE_TIME = "We respond within 24 business hours.";

export const PRODUCT_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "fintech", label: "Fintech" },
  { id: "hospitality", label: "Hospitality" },
  { id: "digital", label: "Digital" },
  { id: "testing", label: "Testing" },
  { id: "ai", label: "AI" },
] as const;

export const SERVICE_SLUGS = [
  "web-development",
  "ai-solutions",
  "automation-testing",
  "saas-development",
  "enterprise-software",
  "cloud-devops",
  "api-development",
  "mobile-apps",
  "ui-ux-design",
  "consulting",
] as const;

export const PRODUCT_SLUGS = [
  "credit-intelligence",
  "sivam-loan",
  "cafe-qr",
  "digihub",
  "ai-testing-platform",
  "automation-framework",
] as const;

export const CASE_STUDY_SLUGS = [
  "credit-intelligence",
  "sivam-loan",
  "cafe-qr",
  "digihub",
  "automation-framework",
] as const;
