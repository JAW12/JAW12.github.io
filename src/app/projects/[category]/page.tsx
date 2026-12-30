import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryShowcaseClient } from "./CategoryShowcaseClient";
import { categoryEcosystems } from "@/data/projects";

// Next.js static export params for static multi-page routing
export async function generateStaticParams() {
  const slugs: { category: string }[] = [];
  
  categoryEcosystems.forEach((c) => {
    slugs.push({ category: c.id });
    if (c.id === "ai") slugs.push({ category: "ai-automation" });
    if (c.id === "software") slugs.push({ category: "software-development" });
    if (c.id === "business") slugs.push({ category: "business-development" });
    if (c.id === "data") slugs.push({ category: "market-research" }, { category: "quant" });
    if (c.id === "design") slugs.push({ category: "multimedia-brand-design" });
  });

  return slugs;
}


// Alias slugs render the same showcase as their canonical category;
// metadata canonical tags point back to the primary slug.
const CATEGORY_ALIASES: Record<string, string> = {
  "ai-automation": "ai",
  "software-development": "software",
  "business-development": "business",
  "market-research": "data",
  quant: "data",
  "multimedia-brand-design": "design",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: rawCategory } = await params;
  const categoryId = CATEGORY_ALIASES[rawCategory] ?? rawCategory;
  const ecosystem = categoryEcosystems.find((c) => c.id === categoryId);

  if (!ecosystem) {
    return {};
  }

  const title = `${ecosystem.categoryName} Projects | Jem Angkasa Wijaya`;
  const description = `Explore ${ecosystem.categoryName} projects by Jem Angkasa Wijaya — production work, case studies, and related projects in this category.`;
  const canonical = `/projects/${ecosystem.id}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: "Jem Angkasa Wijaya Portfolio",
      title,
      description,
      images: [
        {
          url: "/assets/avatar/og-image.jpg",
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: "Jem Angkasa Wijaya — Portfolio",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/assets/avatar/og-image.jpg"],
    },
  };
}

export default async function CategoryShowcasePage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: rawCategory } = await params;

  const categoryId = CATEGORY_ALIASES[rawCategory] ?? rawCategory;

  const ecosystem = categoryEcosystems.find((c) => c.id === categoryId);

  if (!ecosystem) {
    notFound();
  }

  return <CategoryShowcaseClient ecosystemId={ecosystem.id} />;
}
