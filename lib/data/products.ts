import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: "credit-intelligence",
    name: "Credit Intelligence",
    tagline: "AI-powered credit assessment for modern financial institutions",
    description:
      "Credit Intelligence uses machine learning models to evaluate borrower risk with precision and speed, reducing manual review time and improving credit decision accuracy.",
    category: "fintech",
    status: "live",
    features: [
      { icon: "Brain", title: "AI Risk Scoring", description: "ML models trained on financial data for accurate risk prediction." },
      { icon: "BarChart3", title: "Portfolio Analytics", description: "Real-time dashboard for portfolio health monitoring and trends." },
      { icon: "Shield", title: "Fraud Detection", description: "Automated anomaly detection to flag suspicious applications." },
      { icon: "Zap", title: "Instant Decisions", description: "Sub-second credit decisions with configurable rule engines." },
      { icon: "FileText", title: "Compliance Reports", description: "Audit-ready reports for regulatory compliance." },
      { icon: "Users", title: "Multi-User Access", description: "Role-based access for credit officers and managers." },
    ],
    benefits: [
      { title: "Faster Decisions", metric: "80% faster", description: "Reduce credit decision time from days to seconds." },
      { title: "Lower Default Rate", metric: "35% reduction", description: "Better risk models reduce portfolio default exposure." },
      { title: "Cost Savings", metric: "60% lower cost", description: "Automate manual reviews and reduce operational overhead." },
    ],
    techStack: [
      { layer: "Frontend", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { layer: "Backend", technologies: ["Python", "FastAPI", "Celery"] },
      { layer: "AI/ML", technologies: ["scikit-learn", "XGBoost", "Pandas", "NumPy"] },
      { layer: "Database", technologies: ["PostgreSQL", "Redis"] },
      { layer: "Infrastructure", technologies: ["Docker", "AWS", "GitHub Actions"] },
    ],
    screenshots: [],
    faq: [
      { question: "What data does the AI model use?", answer: "The model uses financial history, transaction patterns, and bureau data — all processed securely within your infrastructure." },
      { question: "Can the scoring model be customised?", answer: "Yes. The model is trainable on your institution's historical data and configurable via the rule engine dashboard." },
      { question: "Is the system RBI-compliant?", answer: "Credit Intelligence is built with regulatory audit trails and can be configured for RBI and other regulatory frameworks." },
    ],
    roadmap: [
      { id: "ci-1", title: "WhatsApp Integration", description: "Applicant communication via WhatsApp", product: "credit-intelligence", status: "planned", votes: 0, releasedAt: null },
      { id: "ci-2", title: "Bureau API Integration", description: "Direct CIBIL and Experian integration", product: "credit-intelligence", status: "in_progress", votes: 0, releasedAt: null },
    ],
    changelog: [
      { version: "1.2.0", date: "2025-04-01", changes: ["Added portfolio analytics dashboard", "Improved ML model accuracy by 12%"] },
      { version: "1.0.0", date: "2024-11-01", changes: ["Initial release", "Core credit scoring engine", "Admin dashboard"] },
    ],
    demoVideoUrl: null,
    caseStudySlug: "credit-intelligence",
    relatedProductIds: ["sivam-loan", "digihub"],
  },
  {
    id: "sivam-loan",
    name: "Sivam Loan",
    tagline: "End-to-end loan management for financial institutions",
    description:
      "Sivam Loan streamlines the entire loan lifecycle — from origination to disbursement to repayment — in one unified platform built for modern NBFCs and banks.",
    category: "fintech",
    status: "live",
    features: [
      { icon: "ClipboardList", title: "Loan Origination", description: "Digital application intake with document upload and KYC verification." },
      { icon: "CheckCircle", title: "Approval Workflow", description: "Configurable multi-level approval workflows for credit teams." },
      { icon: "Banknote", title: "Disbursement Engine", description: "Automated disbursement with bank integration and reconciliation." },
      { icon: "Calendar", title: "Repayment Tracking", description: "EMI schedules, auto-reminders, and payment status tracking." },
      { icon: "AlertTriangle", title: "NPA Management", description: "Early warning system for delinquent accounts." },
      { icon: "BarChart2", title: "MIS Reports", description: "Comprehensive management information system reports." },
    ],
    benefits: [
      { title: "Faster Disbursement", metric: "3x faster", description: "Reduce loan processing from weeks to days." },
      { title: "Recovery Rate", metric: "92% on-time", description: "Automated reminders improve repayment discipline." },
      { title: "Operational Cost", metric: "45% reduction", description: "Automate manual loan management tasks." },
    ],
    techStack: [
      { layer: "Frontend", technologies: ["React", "TypeScript", "Tailwind CSS"] },
      { layer: "Backend", technologies: ["Java", "Spring Boot"] },
      { layer: "Database", technologies: ["PostgreSQL", "Redis"] },
      { layer: "Infrastructure", technologies: ["Docker", "AWS RDS", "S3"] },
    ],
    screenshots: [],
    faq: [
      { question: "Does it support multiple loan products?", answer: "Yes — personal loans, business loans, gold loans, and custom products are all configurable." },
      { question: "Can it integrate with our existing core banking system?", answer: "Sivam Loan provides REST APIs and supports integration with major CBS platforms." },
    ],
    roadmap: [
      { id: "sl-1", title: "Mobile App", description: "Borrower self-service mobile application", product: "sivam-loan", status: "planned", votes: 0, releasedAt: null },
    ],
    changelog: [
      { version: "1.1.0", date: "2025-02-01", changes: ["NPA management module", "WhatsApp reminder integration"] },
      { version: "1.0.0", date: "2024-10-01", changes: ["Initial release"] },
    ],
    demoVideoUrl: null,
    caseStudySlug: "sivam-loan",
    relatedProductIds: ["credit-intelligence", "digihub"],
  },
  {
    id: "cafe-qr",
    name: "Cafe QR",
    tagline: "QR-based digital menus and ordering for restaurants",
    description:
      "Cafe QR replaces printed menus with a smart QR-based digital ordering system. Customers scan, browse, and order — all from their phone. No app download required.",
    category: "hospitality",
    status: "live",
    features: [
      { icon: "QrCode", title: "QR Menu", description: "Instant digital menu via QR code — no app, no download." },
      { icon: "ShoppingCart", title: "Table Ordering", description: "Customers order directly from the table, reducing wait staff load." },
      { icon: "ChefHat", title: "Kitchen Display", description: "Live order feed on a kitchen screen for efficient preparation." },
      { icon: "Settings", title: "Menu Management", description: "Update prices, add items, and manage availability in real time." },
      { icon: "CreditCard", title: "Online Payments", description: "Integrated UPI, card, and wallet payments." },
      { icon: "TrendingUp", title: "Sales Analytics", description: "Daily sales reports, popular items, and peak hour insights." },
    ],
    benefits: [
      { title: "Order Value", metric: "28% higher", description: "Digital menus with photos increase average order value." },
      { title: "Table Turnover", metric: "40% faster", description: "Self-ordering reduces wait times and speeds up service." },
      { title: "Printing Cost", metric: "₹0 ongoing", description: "Eliminate menu printing and reprinting costs permanently." },
    ],
    techStack: [
      { layer: "Frontend", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { layer: "Backend", technologies: ["Node.js", "Express"] },
      { layer: "Database", technologies: ["Supabase", "PostgreSQL"] },
      { layer: "Payments", technologies: ["Razorpay"] },
      { layer: "Infrastructure", technologies: ["Vercel"] },
    ],
    screenshots: [],
    faq: [
      { question: "Do customers need to download an app?", answer: "No. Cafe QR works entirely in the browser — scan the QR code and the menu opens instantly." },
      { question: "Can I manage multiple branches?", answer: "Yes. The admin panel supports multiple locations with individual menus and reporting." },
    ],
    roadmap: [
      { id: "cq-1", title: "Loyalty Programme", description: "Built-in customer loyalty points and rewards", product: "cafe-qr", status: "planned", votes: 0, releasedAt: null },
    ],
    changelog: [
      { version: "1.0.0", date: "2024-09-01", changes: ["Initial release with QR menu and table ordering"] },
    ],
    demoVideoUrl: null,
    caseStudySlug: "cafe-qr",
    relatedProductIds: ["digihub"],
  },
  {
    id: "digihub",
    name: "DigiHub",
    tagline: "Centralised digital operations for modern businesses",
    description:
      "DigiHub brings teams, workflows, and business data into one unified digital workspace — reducing tool sprawl and improving operational visibility across departments.",
    category: "digital",
    status: "live",
    features: [
      { icon: "Layout", title: "Unified Dashboard", description: "All business metrics in one configurable dashboard." },
      { icon: "Users", title: "Team Management", description: "User roles, departments, and task assignments." },
      { icon: "Workflow", title: "Workflow Automation", description: "Build automated workflows without code." },
      { icon: "FileStack", title: "Document Hub", description: "Centralised document storage with version control." },
      { icon: "Bell", title: "Smart Notifications", description: "Role-based alerts for tasks, deadlines, and approvals." },
      { icon: "PieChart", title: "Business Intelligence", description: "Custom reports and real-time performance metrics." },
    ],
    benefits: [
      { title: "Tool Consolidation", metric: "5 tools → 1", description: "Replace multiple disconnected SaaS tools with one platform." },
      { title: "Productivity", metric: "30% increase", description: "Teams spend less time context-switching and more time working." },
      { title: "Visibility", metric: "100% real-time", description: "Every department's work visible to leadership in real time." },
    ],
    techStack: [
      { layer: "Frontend", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { layer: "Backend", technologies: ["Node.js", "Fastify"] },
      { layer: "Database", technologies: ["PostgreSQL", "Redis"] },
      { layer: "Infrastructure", technologies: ["Docker", "AWS"] },
    ],
    screenshots: [],
    faq: [
      { question: "Can DigiHub integrate with existing tools?", answer: "Yes. DigiHub provides a REST API and Zapier integration for connecting your existing software stack." },
    ],
    roadmap: [
      { id: "dh-1", title: "Mobile App", description: "iOS and Android mobile application", product: "digihub", status: "in_progress", votes: 0, releasedAt: null },
    ],
    changelog: [
      { version: "1.0.0", date: "2024-12-01", changes: ["Initial release"] },
    ],
    demoVideoUrl: null,
    caseStudySlug: "digihub",
    relatedProductIds: ["cafe-qr", "credit-intelligence"],
  },
  {
    id: "ai-testing-platform",
    name: "AI Testing Platform",
    tagline: "AI writes, maintains, and optimises your test suite",
    description:
      "Our upcoming AI Testing Platform uses large language models to automatically generate, maintain, and optimise automated test suites — dramatically reducing the engineering effort required for quality assurance.",
    category: "ai",
    status: "upcoming",
    features: [
      { icon: "Sparkles", title: "AI Test Generation", description: "Describe a feature in plain English — AI writes the tests." },
      { icon: "RefreshCw", title: "Self-Healing Tests", description: "Tests automatically update when your UI changes." },
      { icon: "GitBranch", title: "CI/CD Integration", description: "Plug directly into GitHub Actions, Jenkins, and GitLab CI." },
      { icon: "BarChart", title: "Coverage Intelligence", description: "AI identifies untested code paths and suggests tests." },
      { icon: "Eye", title: "Visual Regression", description: "Screenshot comparison with AI-powered diff analysis." },
      { icon: "Layers", title: "Multi-Framework", description: "Supports Playwright, Selenium, and Cypress." },
    ],
    benefits: [
      { title: "Test Authoring Time", metric: "70% reduction", description: "AI writes the boilerplate — engineers review and refine." },
      { title: "Test Maintenance", metric: "Near zero", description: "Self-healing tests adapt to UI changes automatically." },
      { title: "Coverage", metric: "95%+ target", description: "AI ensures comprehensive coverage across all user flows." },
    ],
    techStack: [
      { layer: "AI/ML", technologies: ["Claude API", "OpenAI API", "LangChain"] },
      { layer: "Testing", technologies: ["Playwright", "Selenium", "Pytest"] },
      { layer: "Backend", technologies: ["Python", "FastAPI"] },
      { layer: "Infrastructure", technologies: ["Docker", "GitHub Actions"] },
    ],
    screenshots: [],
    faq: [
      { question: "When will this be available?", answer: "We are targeting a beta release in Q4 2025. Join our waitlist to be notified first." },
      { question: "What testing frameworks will it support?", answer: "Playwright, Selenium, and Cypress at launch, with Vitest and Jest planned for a subsequent release." },
    ],
    roadmap: [
      { id: "atp-1", title: "Private Beta", description: "Invite-only beta for select organisations", product: "ai-testing-platform", status: "in_progress", votes: 0, releasedAt: null },
      { id: "atp-2", title: "Public Launch", description: "General availability release", product: "ai-testing-platform", status: "planned", votes: 0, releasedAt: null },
    ],
    changelog: [],
    demoVideoUrl: null,
    caseStudySlug: null,
    relatedProductIds: ["automation-framework"],
  },
  {
    id: "automation-framework",
    name: "Automation Framework",
    tagline: "Enterprise-grade test automation that integrates with any CI/CD pipeline",
    description:
      "A battle-tested, opinionated automation testing framework built on Playwright and Python — designed for teams that need reliable, scalable, and maintainable test automation.",
    category: "testing",
    status: "live",
    features: [
      { icon: "Box", title: "Page Object Model", description: "Structured POM architecture for scalable test organisation." },
      { icon: "GitPullRequest", title: "CI/CD Ready", description: "Works with GitHub Actions, Jenkins, GitLab CI out of the box." },
      { icon: "BarChart2", title: "Allure Reports", description: "Beautiful test reports with history, trends, and screenshots." },
      { icon: "Shuffle", title: "Parallel Execution", description: "Run hundreds of tests in parallel across browsers and environments." },
      { icon: "Database", title: "Data-Driven Testing", description: "CSV, JSON, and database-driven test parameters." },
      { icon: "Terminal", title: "CLI Tool", description: "Simple CLI for scaffolding, running, and reporting tests." },
    ],
    benefits: [
      { title: "Setup Time", metric: "Hours not weeks", description: "Scaffold a full test suite in under an hour with our CLI." },
      { title: "Test Reliability", metric: "99.2% pass rate", description: "Built-in retry logic and flake detection for stable pipelines." },
      { title: "Maintenance Cost", metric: "60% lower", description: "POM architecture means updating 1 file instead of 50." },
    ],
    techStack: [
      { layer: "Testing", technologies: ["Playwright", "Python", "Pytest"] },
      { layer: "Reporting", technologies: ["Allure", "pytest-html"] },
      { layer: "CI/CD", technologies: ["GitHub Actions", "Docker"] },
      { layer: "Utilities", technologies: ["Faker", "pandas", "pydantic"] },
    ],
    screenshots: [],
    faq: [
      { question: "Is this open source?", answer: "The core framework is available on GitHub. Enterprise extensions with advanced features are available via a commercial licence." },
      { question: "What experience level is needed?", answer: "The framework is designed for QA engineers with basic Python knowledge. No advanced automation expertise required." },
    ],
    roadmap: [
      { id: "af-1", title: "AI Test Generator Plugin", description: "Plugin that integrates with AI Testing Platform", product: "automation-framework", status: "planned", votes: 0, releasedAt: null },
    ],
    changelog: [
      { version: "2.1.0", date: "2025-03-01", changes: ["Playwright 1.42 support", "Parallel execution improvements"] },
      { version: "2.0.0", date: "2024-11-01", changes: ["Complete rewrite with Playwright", "Allure reporting"] },
    ],
    demoVideoUrl: null,
    caseStudySlug: "automation-framework",
    relatedProductIds: ["ai-testing-platform"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.id === slug);
}

export function getRelatedProducts(ids: string[]): Product[] {
  return products.filter((p) => ids.includes(p.id));
}
