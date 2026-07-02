// ── KaSar Tech — Shared TypeScript Types ──────────────────────────

export type ProductStatus = "live" | "beta" | "upcoming" | "in-development";
export type ProductCategory = "fintech" | "hospitality" | "digital" | "testing" | "ai";
export type TechCategory = "frontend" | "backend" | "database" | "cloud" | "testing" | "ai" | "design" | "monitoring";
export type RoadmapStatus = "planned" | "research" | "in_progress" | "testing" | "released" | "completed";

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface Benefit {
  title: string;
  metric: string;
  description: string;
}

export interface TechLayer {
  layer: string;
  technologies: string[];
}

export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  number: number;
  icon: string;
  title: string;
  description: string;
}

export interface ResultMetric {
  label: string;
  value: string;
  description: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  rating: number;
  text: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  changes: string[];
}

export interface Differentiator {
  icon: string;
  title: string;
  description: string;
}

export interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  product: string;
  status: RoadmapStatus;
  votes: number;
  releasedAt: string | null;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  status: ProductStatus;
  features: Feature[];
  benefits: Benefit[];
  techStack: TechLayer[];
  screenshots: Screenshot[];
  faq: FAQItem[];
  roadmap: RoadmapItem[];
  changelog: ChangelogEntry[];
  demoVideoUrl: string | null;
  caseStudySlug: string | null;
  relatedProductIds: string[];
}

export interface Service {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  capabilities: string[];
  differentiators: Differentiator[];
  process: ProcessStep[];
  technologies: string[];
  relatedProductIds: string[];
  faq: FAQItem[];
}

export interface CaseStudy {
  slug: string;
  productId: string;
  title: string;
  headline: string;
  clientType: string;
  category: string;
  timeline: string;
  teamSize: string;
  status: "live" | "delivered" | "in-progress";
  techStack: TechLayer[];
  results: ResultMetric[];
  screenshots: Screenshot[];
  demoVideoUrl: string | null;
  testimonial: Testimonial | null;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string | null;
  linkedinUrl: string;
  areas: string[];
}

export interface Technology {
  id: string;
  name: string;
  category: TechCategory;
  logoPath: string;
  description: string;
  docsUrl: string;
}

export interface Review {
  id: string;
  productId: string | null;
  reviewerName: string;
  reviewerRole: string;
  reviewerCompany: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  date: string;
  source: "internal" | "google" | "placeholder";
  isPlaceholder: boolean;
}

export interface Download {
  id: string;
  title: string;
  description: string;
  fileSize: string;
  url: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}
