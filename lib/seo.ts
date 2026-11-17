import type { Metadata } from "next";
import { SITE_URL, BRAND_NAME } from "@/data/site";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}

/**
 * Generates complete Next.js Metadata for a page: unique title,
 * description, self-referencing canonical, Open Graph and Twitter tags.
 */
export function buildMetadata({ title, description, path, ogImage }: PageMetaInput): Metadata {
  const url = `${SITE_URL}${path}`;
  const image = ogImage ?? `${SITE_URL}/opengraph-image`;

  return {
    // `absolute` bypasses the root layout's title template (`%s | Brand`)
    // — our route titles already include the brand name themselves, so
    // without this every page title would show the brand twice.
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: BRAND_NAME,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}
