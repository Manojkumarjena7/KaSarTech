import { products } from "@/lib/data/products";
import { services } from "@/lib/data/services";
import { CONTACT, RESPONSE_TIME, SITE_NAME } from "@/lib/constants";

export function buildKnowledgeBase() {
  return {
    company: {
      name: SITE_NAME,
      tagline: "Intelligent software for an AI-first world",
      mission: "We build AI applications, SaaS platforms, automation testing solutions, and enterprise software that scale.",
      founders: ["Manoj Kumar Jena (Founder & CEO)", "Bipul Jena (Co-Founder)"],
    },
    products: products.map((p) => ({
      id: p.id,
      name: p.name,
      status: p.status,
      tagline: p.tagline,
      description: p.description,
      category: p.category,
    })),
    services: services.map((s) => ({
      id: s.id,
      name: s.name,
      tagline: s.tagline,
      capabilities: s.capabilities,
    })),
    pricing: {
      model: "custom-quote",
      tiers: ["Starter", "Growth", "Enterprise"],
      note: "We never publish fixed prices. Every project is scoped after a free 30-minute consultation.",
    },
    contact: {
      email: CONTACT.email,
      phone: CONTACT.phone,
      responseTime: RESPONSE_TIME,
    },
  };
}
