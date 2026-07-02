import type { Metadata } from "next";
import { HomeHero } from "@/components/pages/home/HomeHero";
import { HomeServices } from "@/components/pages/home/HomeServices";
import { HomeProducts } from "@/components/pages/home/HomeProducts";
import { HomeWhyUs } from "@/components/pages/home/HomeWhyUs";
import { HomeTechStack } from "@/components/pages/home/HomeTechStack";
import { HomeProcess } from "@/components/pages/home/HomeProcess";
import { HomeFounders } from "@/components/pages/home/HomeFounders";
import { CTABanner } from "@/components/sections/CTABanner";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";
import { services } from "@/lib/data/services";
import { products } from "@/lib/data/products";
import { teamMembers } from "@/lib/data/team";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Intelligent Software for an AI-First World`,
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: `${SITE_NAME} — Intelligent Software for an AI-First World`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
  },
};

const servicePreview = services.map(({ id, name, tagline, icon }) => ({ id, name, tagline, icon }));
const productPreview = products.map(({ id, name, tagline, category, status }) => ({ id, name, tagline, category, status }));

export default function HomePage() {
  return (
    <>
      <OrganizationJsonLd />
      <HomeHero />
      <HomeServices services={servicePreview} />
      <HomeProducts products={productPreview} />
      <HomeWhyUs />
      <HomeTechStack />
      <HomeProcess />
      <HomeFounders founders={teamMembers} />
      <CTABanner
        headline="Ready to Build Something Great?"
        subtext="Let's talk about your project. No pitch. No pressure."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="See Case Studies"
        secondaryHref="/case-studies"
      />
    </>
  );
}
