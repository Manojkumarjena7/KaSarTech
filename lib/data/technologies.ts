import type { Technology } from "@/types";

export const technologies: Technology[] = [
  { id: "nextjs", name: "Next.js", category: "frontend", logoPath: "/logos/nextjs.svg", description: "React framework powering our web applications and marketing sites with App Router and RSC.", docsUrl: "https://nextjs.org" },
  { id: "react", name: "React", category: "frontend", logoPath: "/logos/react.svg", description: "UI library for building composable, interactive component-driven interfaces.", docsUrl: "https://react.dev" },
  { id: "typescript", name: "TypeScript", category: "frontend", logoPath: "/logos/typescript.svg", description: "Type-safe JavaScript across every project — frontend, backend, and API routes.", docsUrl: "https://typescriptlang.org" },
  { id: "tailwindcss", name: "Tailwind CSS", category: "frontend", logoPath: "/logos/tailwind.svg", description: "Utility-first CSS framework with design token system for consistent, rapid UI development.", docsUrl: "https://tailwindcss.com" },
  { id: "framer-motion", name: "Framer Motion", category: "frontend", logoPath: "/logos/framer.svg", description: "Production-ready animation library for React — used for all UI motion and transitions.", docsUrl: "https://framer.com/motion" },
  { id: "python", name: "Python", category: "backend", logoPath: "/logos/python.svg", description: "Primary language for automation testing, AI/ML pipelines, and backend services.", docsUrl: "https://python.org" },
  { id: "fastapi", name: "FastAPI", category: "backend", logoPath: "/logos/fastapi.svg", description: "High-performance Python web framework for building APIs with automatic OpenAPI documentation.", docsUrl: "https://fastapi.tiangolo.com" },
  { id: "java", name: "Java", category: "backend", logoPath: "/logos/java.svg", description: "Enterprise-grade backend development for large-scale, mission-critical applications.", docsUrl: "https://java.com" },
  { id: "spring-boot", name: "Spring Boot", category: "backend", logoPath: "/logos/spring.svg", description: "Java framework for enterprise microservices and backend application development.", docsUrl: "https://spring.io/projects/spring-boot" },
  { id: "nodejs", name: "Node.js", category: "backend", logoPath: "/logos/nodejs.svg", description: "JavaScript runtime for lightweight API services, webhooks, and real-time features.", docsUrl: "https://nodejs.org" },
  { id: "supabase", name: "Supabase", category: "database", logoPath: "/logos/supabase.svg", description: "Managed PostgreSQL with Auth, Storage, and Realtime — our primary application backend.", docsUrl: "https://supabase.com" },
  { id: "postgresql", name: "PostgreSQL", category: "database", logoPath: "/logos/postgresql.svg", description: "The relational database behind all our data-intensive products.", docsUrl: "https://postgresql.org" },
  { id: "redis", name: "Redis", category: "database", logoPath: "/logos/redis.svg", description: "In-memory data store for caching, session management, and rate limiting.", docsUrl: "https://redis.io" },
  { id: "aws", name: "AWS", category: "cloud", logoPath: "/logos/aws.svg", description: "Cloud infrastructure for enterprise products requiring custom VPC, RDS, and S3 configurations.", docsUrl: "https://aws.amazon.com" },
  { id: "vercel", name: "Vercel", category: "cloud", logoPath: "/logos/vercel.svg", description: "Primary deployment platform — Edge Network, Preview Deployments, and automatic scaling.", docsUrl: "https://vercel.com" },
  { id: "docker", name: "Docker", category: "cloud", logoPath: "/logos/docker.svg", description: "Containerisation for consistent environments across development, staging, and production.", docsUrl: "https://docker.com" },
  { id: "playwright", name: "Playwright", category: "testing", logoPath: "/logos/playwright.svg", description: "Core end-to-end testing framework used in our Automation Framework product.", docsUrl: "https://playwright.dev" },
  { id: "pytest", name: "Pytest", category: "testing", logoPath: "/logos/pytest.svg", description: "Python testing framework for unit, integration, and API test suites.", docsUrl: "https://pytest.org" },
  { id: "openai", name: "OpenAI", category: "ai", logoPath: "/logos/openai.svg", description: "GPT-4o and Whisper API integration for AI features across our product suite.", docsUrl: "https://openai.com" },
  { id: "anthropic", name: "Claude (Anthropic)", category: "ai", logoPath: "/logos/anthropic.svg", description: "Claude API powering KaSar AI and AI Testing Platform intelligent features.", docsUrl: "https://anthropic.com" },
  { id: "langchain", name: "LangChain", category: "ai", logoPath: "/logos/langchain.svg", description: "Framework for building LLM-powered applications with memory, tools, and RAG.", docsUrl: "https://langchain.com" },
  { id: "github", name: "GitHub", category: "monitoring", logoPath: "/logos/github.svg", description: "Version control, code review, and CI/CD via GitHub Actions for every project.", docsUrl: "https://github.com" },
  { id: "figma", name: "Figma", category: "design", logoPath: "/logos/figma.svg", description: "Design tool for all UI design, prototyping, and design system documentation.", docsUrl: "https://figma.com" },
];

export function getTechByCategory(category: Technology["category"]): Technology[] {
  return technologies.filter((t) => t.category === category);
}
