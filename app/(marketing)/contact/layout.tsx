import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  openGraph: { title: "Contact | KaSar Tech", description: "Get in touch with KaSar Tech. Tell us about your project — we respond within 24 business hours." },
  description: "Get in touch with KaSar Tech. Tell us about your project — web development, AI solutions, automation testing, or enterprise software. We respond within 24 business hours.",
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
