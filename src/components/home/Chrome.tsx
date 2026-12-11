"use client";

import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { HTML_LANG, LANGS, type HomeCopy, type Lang } from "@/content/home-i18n";
import { DEFAULT_LANG, PRIVACY_PATH, TERMS_PATH, homePath, langHash } from "@/content/routes";
import s from "./home.module.css";

/* ------------------------------------------------------------------ */
/*  Language: Spanish by default; #en / #pt in the URL switch it        */
/* ------------------------------------------------------------------ */

export { DEFAULT_LANG, PRIVACY_PATH, TERMS_PATH, homePath, langHash };

function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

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
  /** Legal pages switch language in place (#en / #pt); the home navigates to /en, /pt. */
  setLang?: (l: Lang) => void;
  /** Section links and CTA only make sense on the home page. */
  variant: "home" | "page";
}

export function Nav({ t, lang, setLang, variant }: NavProps) {
  const home = variant === "home";
  const onLang = (l: Lang) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (home || !setLang) return; // real navigation to /, /en, /pt
    e.preventDefault();
    setLang(l);
  };
  return (
    <nav className={s.nav}>
      <div className={s.wrap}>
        <a className={s.logo} href={home ? "#top" : homePath(lang)}>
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
              <a
                key={l}
                href={home ? homePath(l) : langHash(l) || "#"}
                hrefLang={l}
                aria-current={l === lang}
                onClick={onLang(l)}
              >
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
