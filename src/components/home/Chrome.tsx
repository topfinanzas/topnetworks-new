"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { HTML_LANG, LANGS, type HomeCopy, type Lang } from "@/content/home-i18n";
import s from "./home.module.css";

/* ------------------------------------------------------------------ */
/*  Language: Spanish by default; #en / #pt in the URL switch it        */
/* ------------------------------------------------------------------ */

export const DEFAULT_LANG: Lang = "es";

function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

/** Hash that selects a language: empty for the default (Spanish). */
export function langHash(lang: Lang): string {
  return lang === DEFAULT_LANG ? "" : `#${lang}`;
}

export const TERMS_PATH = "/terminos-y-condiciones";
export const PRIVACY_PATH = "/politica-de-privacidad";

export function useLang(): [Lang, (next: Lang) => void] {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    const fromHash = (): void => {
      const h = window.location.hash.replace("#", "");
      if (isLang(h)) setLangState(h);
      else if (h === "") setLangState(DEFAULT_LANG);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);

  const setLang = useCallback((next: Lang): void => {
    setLangState(next);
    const { pathname, search } = window.location;
    window.history.replaceState(null, "", `${pathname}${search}${langHash(next)}`);
  }, []);

  return [lang, setLang];
}

/* ------------------------------------------------------------------ */
/*  Nav                                                                */
/* ------------------------------------------------------------------ */

interface NavProps {
  t: HomeCopy;
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Section links and CTA only make sense on the home page. */
  variant: "home" | "page";
}

export function Nav({ t, lang, setLang, variant }: NavProps) {
  const onLang = (l: Lang) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setLang(l);
  };
  const home = variant === "home";
  return (
    <nav className={s.nav}>
      <div className={s.wrap}>
        <a className={s.logo} href={home ? "#top" : `/${langHash(lang)}`}>
          <i aria-hidden="true" />
          Top Networks
        </a>
        {home && (
          <div className={s.links}>
            <a href="#solutions">{t.n1}</a>
            <a href="#pilot">{t.n7}</a>
            <a href="#technology">{t.n2}</a>
            <a href="#how">{t.n3}</a>
            <a href="#region">{t.n4}</a>
            <a href="#quality">{t.n5}</a>
            <a href="#faq">{t.n6}</a>
          </div>
        )}
        <div className={s.right}>
          <div className={s.lang} role="group" aria-label={t.langLabel}>
            {LANGS.map((l) => (
              <a key={l} href={langHash(l) || "#"} aria-current={l === lang} onClick={onLang(l)}>
                {l.toUpperCase()}
              </a>
            ))}
          </div>
          {home && (
            <a className={`${s.btn} ${s.btnV} ${s.navCta}`} href="#contact">
              {t.cta1}
            </a>
          )}
        </div>
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */

export function SiteFooter({ t, lang }: { t: HomeCopy; lang: Lang }) {
  const h = langHash(lang);
  return (
    <footer className={s.footer}>
      <div className={s.wrap}>
        <span>{t.ft1}</span>
        <span className={s.gcsp}>
          <Image src="/images/google-cloud-platform-slide-13.webp" alt="" width={22} height={18} />
          {t.gcsp}
        </span>
        <span>{t.ft2}</span>
        <span className={s.legalLinks}>
          <a href={`${PRIVACY_PATH}${h}`}>{t.legalPrivacy}</a>
          <span aria-hidden="true">·</span>
          <a href={`${TERMS_PATH}${h}`}>{t.legalTerms}</a>
        </span>
      </div>
    </footer>
  );
}
