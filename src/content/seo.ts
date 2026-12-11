import type { Metadata } from "next";
import { COPY, type Lang } from "./home-i18n";
import { SITE_URL, homePath } from "./routes";

const DESCRIPTION: Record<Lang, string> = {
  es: "Nuestra IA TOP Genius convierte artículos, páginas de producto y series en video vertical y de formato corto, en español y portugués.",
  en: "Our TOP Genius AI turns articles, product pages and series into vertical and short-form video in Spanish and Portuguese.",
  pt: "Nossa IA TOP Genius transforma artigos, páginas de produto e séries em vídeo vertical e de formato curto, em português e espanhol.",
};

const OG_DESCRIPTION: Record<Lang, string> = {
  es: "Video vertical, microdramas y contenido a video con IA, en español y portugués.",
  en: "Vertical video, microdramas and AI content-to-video, in Spanish and Portuguese.",
  pt: "Vídeo vertical, microdramas e conteúdo em vídeo com IA, em português e espanhol.",
};

const OG_LOCALE: Record<Lang, string> = { es: "es_419", en: "en_US", pt: "pt_BR" };

/** Metadata for the home in one language: canonical, hreflang, Open Graph, Twitter. */
export function homeMetadata(lang: Lang): Metadata {
  const title = COPY[lang].metaTitle;
  const image = { url: "/images/og-cover.jpg", width: 1200, height: 630, alt: title };
  return {
    metadataBase: new URL(SITE_URL),
    description: DESCRIPTION[lang],
    alternates: {
      canonical: homePath(lang),
      languages: { es: "/", en: "/en", "pt-BR": "/pt", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      siteName: "Top Networks",
      url: homePath(lang),
      title,
      description: OG_DESCRIPTION[lang],
      locale: OG_LOCALE[lang],
      alternateLocale: Object.values(OG_LOCALE).filter((l) => l !== OG_LOCALE[lang]),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: OG_DESCRIPTION[lang],
      images: [image.url],
    },
  };
}
