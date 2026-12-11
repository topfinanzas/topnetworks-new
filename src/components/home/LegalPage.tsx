"use client";

import { COPY } from "@/content/home-i18n";
import { PRIVACY, TERMS } from "@/content/legal";
import { Nav, SiteFooter, langHash, useLang } from "./Chrome";
import Parallax from "./Parallax";
import s from "./home.module.css";

const DOCS = { terms: TERMS, privacy: PRIVACY } as const;

export default function LegalPage({ doc }: { doc: keyof typeof DOCS }) {
  const [lang, setLang] = useLang();
  const t = COPY[lang];
  const d = DOCS[doc][lang];

  return (
    <div className={s.page}>
      <title>{`${d.title} — Top Networks`}</title>
      <Nav t={t} lang={lang} setLang={setLang} variant="page" />
      <main className={s.legalMain}>
        <div className={s.wrap}>
          <a className={s.legalBack} href={`/${langHash(lang)}`}>
            ← {t.legalBack}
          </a>
          <h1>{d.title}</h1>
          <p className={s.legalUpdated}>{d.updated}</p>
          <p className={s.legalIntro}>{d.intro}</p>
          {d.sections.map((section) => (
            <Parallax key={section.heading} fadeOut={false} depth={0.5}>
              <section className={s.legalSection}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            </Parallax>
          ))}
        </div>
      </main>
      <SiteFooter t={t} lang={lang} />
    </div>
  );
}
