import type { Lang } from "./home-i18n";

/** Shared by server (metadata) and client components; keep it free of "use client". */
export const DEFAULT_LANG: Lang = "es";
export const SITE_URL = "https://topnetworks.co";
export const TERMS_PATH = "/terminos-y-condiciones";
export const PRIVACY_PATH = "/politica-de-privacidad";

/** Home page route for each language: / (Spanish), /en, /pt. Indexable, unlike a #hash. */
export function homePath(lang: Lang): string {
  return lang === DEFAULT_LANG ? "/" : `/${lang}`;
}

/** Hash that selects a language on the legal pages: empty for the default (Spanish). */
export function langHash(lang: Lang): string {
  return lang === DEFAULT_LANG ? "" : `#${lang}`;
}
