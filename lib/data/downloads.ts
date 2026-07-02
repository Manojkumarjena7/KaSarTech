import type { Download } from "@/types";

export const downloads: Download[] = [
  {
    id: "company-profile",
    title: "Company Profile",
    description: "Overview of KaSar Tech: who we are, what we build, our team, products, and services.",
    fileSize: "2.4 MB",
    url: "/downloads/kasar-tech-company-profile.pdf",
    icon: "Building2",
  },
  {
    id: "service-catalogue",
    title: "Service Catalogue",
    description: "Full list of all 10 services with descriptions, scope, and typical engagement timelines.",
    fileSize: "1.8 MB",
    url: "/downloads/kasar-tech-service-catalogue.pdf",
    icon: "BookOpen",
  },
  {
    id: "portfolio",
    title: "Portfolio",
    description: "Selected products and projects with screenshots, technology stacks, and results.",
    fileSize: "3.1 MB",
    url: "/downloads/kasar-tech-portfolio.pdf",
    icon: "Layers",
  },
  {
    id: "automation-testing-brochure",
    title: "Automation Testing Brochure",
    description: "Deep dive into our automation testing services, Automation Framework, and AI Testing Platform.",
    fileSize: "1.2 MB",
    url: "/downloads/kasar-tech-automation-testing.pdf",
    icon: "TestTube2",
  },
  {
    id: "ai-solutions-brochure",
    title: "AI Solutions Brochure",
    description: "Our AI development capabilities, integration approach, and AI product roadmap.",
    fileSize: "1.5 MB",
    url: "/downloads/kasar-tech-ai-solutions.pdf",
    icon: "Brain",
  },
];
