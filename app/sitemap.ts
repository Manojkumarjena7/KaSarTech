import type { MetadataRoute } from "next";
import { SITE_URL, SERVICE_SLUGS, PRODUCT_SLUGS, CASE_STUDY_SLUGS } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { url: "", priority: 1.0, changeFrequency: "daily" as const },
    { url: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/products", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/case-studies", priority: 0.8, changeFrequency: "weekly" as const },
    { url: "/technologies", priority: 0.6, changeFrequency: "monthly" as const },
    { url: "/trust", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/pricing", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/careers", priority: 0.5, changeFrequency: "weekly" as const },
    { url: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/roadmap", priority: 0.6, changeFrequency: "weekly" as const },
    { url: "/downloads", priority: 0.5, changeFrequency: "monthly" as const },
    { url: "/newsletter", priority: 0.4, changeFrequency: "monthly" as const },
    { url: "/privacy", priority: 0.2, changeFrequency: "yearly" as const },
    { url: "/terms", priority: 0.2, changeFrequency: "yearly" as const },
    { url: "/cookies", priority: 0.2, changeFrequency: "yearly" as const },
  ].map((route) => ({
    url: `${SITE_URL}${route.url}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const serviceRoutes = SERVICE_SLUGS.map((slug) => ({
    url: `${SITE_URL}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const productRoutes = PRODUCT_SLUGS.map((slug) => ({
    url: `${SITE_URL}/products/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const caseStudyRoutes = CASE_STUDY_SLUGS.map((slug) => ({
    url: `${SITE_URL}/case-studies/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...productRoutes, ...caseStudyRoutes];
}
