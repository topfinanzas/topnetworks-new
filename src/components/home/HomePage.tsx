"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import emailjs from "@emailjs/browser";
import { COPY, HTML_LANG, LANGS, type HomeCopy, type Lang } from "@/content/home-i18n";
import Parallax, { useLayerDrift } from "./Parallax";
import s from "./home.module.css";

/* ------------------------------------------------------------------ */
/*  Language: EN by default, #es / #pt in the URL switch it            */
/* ------------------------------------------------------------------ */

function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

function useLang(): [Lang, (next: Lang) => void] {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const fromHash = (): void => {
      const h = window.location.hash.replace("#", "");
      if (isLang(h)) setLangState(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  // The <title> is rendered by <HomePage> (React 19 hoists it into <head>),
  // so it follows the language; only <html lang> is set here.
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);

  const setLang = useCallback((next: Lang): void => {
    setLangState(next);
    window.history.replaceState(null, "", `#${next}`);
  }, []);

  return [lang, setLang];
}

/** Depth for the i-th item of a grid row: neighbours arrive slightly out of step. */
function rowDepth(i: number, perRow: number): number {
  return 1 + (i % perRow) * 0.22;
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  const [lang, setLang] = useLang();
  const t = COPY[lang];

  return (
    <div className={s.page}>
      <title>{t.metaTitle}</title>
      <Nav t={t} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} />
        <Stats t={t} />
        <Solutions t={t} />
        <Pilot t={t} />
        <Technology t={t} />
        <HowItWorks t={t} />
        <Region t={t} />
        <Quality t={t} />
        <About t={t} />
        <Faq t={t} />
        <Contact t={t} />
      </main>
      <footer className={s.footer}>
        <div className={s.wrap}>
          <span>{t.ft1}</span>
          <span>{t.ft2}</span>
          <span>{t.ft3}</span>
        </div>
      </footer>
    </div>
  );
}

interface SectionProps {
  t: HomeCopy;
}

/* ---------- Nav ---------- */

function Nav({ t, lang, setLang }: SectionProps & { lang: Lang; setLang: (l: Lang) => void }) {
  const onLang = (l: Lang) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setLang(l);
  };
  return (
    <nav className={s.nav}>
      <div className={s.wrap}>
        <a className={s.logo} href="#top">
          <i aria-hidden="true" />
          Top Networks
        </a>
        <div className={s.links}>
          <a href="#solutions">{t.n1}</a>
          <a href="#pilot">{t.n7}</a>
          <a href="#technology">{t.n2}</a>
          <a href="#how">{t.n3}</a>
          <a href="#region">{t.n4}</a>
          <a href="#quality">{t.n5}</a>
          <a href="#faq">{t.n6}</a>
        </div>
        <div className={s.right}>
          <div className={s.lang} role="group" aria-label={t.langLabel}>
            {LANGS.map((l) => (
              <a key={l} href={`#${l}`} aria-current={l === lang} onClick={onLang(l)}>
                {l.toUpperCase()}
              </a>
            ))}
          </div>
          <a className={`${s.btn} ${s.btnV} ${s.navCta}`} href="#contact">
            {t.cta1}
          </a>
        </div>
      </div>
    </nav>
  );
}

/* ---------- Hero: copy and three phones drift at different speeds ---------- */

const heroIntro = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function Hero({ t }: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const copyY = useLayerDrift(scrollYProgress, 70);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, reduce ? 1 : 0.2]);
  const p1Y = useLayerDrift(scrollYProgress, -60);
  const p2Y = useLayerDrift(scrollYProgress, -130);
  const p3Y = useLayerDrift(scrollYProgress, -90);

  const intro = reduce ? undefined : "hidden";

  return (
    <header className={s.hero} id="top" ref={ref}>
      <div className={s.wrap}>
        <motion.div style={{ y: copyY, opacity: copyOpacity }}>
          <motion.span className={s.kicker} variants={heroIntro} initial={intro} animate="show" custom={0}>
            {t.kick}
          </motion.span>
          <motion.h1 variants={heroIntro} initial={intro} animate="show" custom={1}>
            {t.h1}
          </motion.h1>
          <motion.p className={s.lead} variants={heroIntro} initial={intro} animate="show" custom={2}>
            {t.lead}
          </motion.p>
          <motion.div className={s.ctas} variants={heroIntro} initial={intro} animate="show" custom={3}>
            <a className={`${s.btn} ${s.btnV}`} href="#contact">
              {t.cta1}
            </a>
            <a className={`${s.btn} ${s.btnO}`} href="#solutions">
              {t.cta2}
            </a>
          </motion.div>
        </motion.div>

        <div className={s.phones} role="img" aria-label={t.phonesLabel}>
          <motion.div className={`${s.slot} ${s.slot1}`} style={{ y: p1Y }}>
            <motion.div variants={heroIntro} initial={intro} animate="show" custom={3}>
              <div className={`${s.phone} ${s.tiltL}`}>
                <div className={`${s.scr} ${s.s1}`}>
                  <span className={s.tag}>{t.ph1a}</span>
                  <b>{t.ph1b}</b>
                  <span>{t.ph1c}</span>
                  <div className={s.unlock}>{t.ph1d}</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
          <motion.div className={`${s.slot} ${s.slot2}`} style={{ y: p2Y }}>
            <motion.div variants={heroIntro} initial={intro} animate="show" custom={2}>
              <div className={`${s.phone} ${s.float}`}>
                <div className={`${s.scr} ${s.s2}`}>
                  <span className={`${s.tag} ${s.tagY}`}>{t.ph2a}</span>
                  <div className={s.figure} />
                  <b>{t.ph2b}</b>
                  <span>{t.ph2c}</span>
                  <div className={s.bar3}>
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
          <motion.div className={`${s.slot} ${s.slot3}`} style={{ y: p3Y }}>
            <motion.div variants={heroIntro} initial={intro} animate="show" custom={4}>
              <div className={`${s.phone} ${s.tiltR}`}>
                <div className={`${s.scr} ${s.s3}`}>
                  <span className={s.tag}>{t.ph3a}</span>
                  <b>{t.ph3b}</b>
                  <div className={s.lines}>
                    <i style={{ width: "90%" }} />
                    <i style={{ width: "70%" }} />
                    <i style={{ width: "80%" }} />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}

/* ---------- Stats ---------- */

function Stats({ t }: SectionProps) {
  const items: [string, string][] = [
    ["24M", t.st1],
    ["44M", t.st2],
    ["27%", t.st3],
    ["$0.27", t.st4],
  ];
  return (
    <section className={s.stats}>
      <div className={s.wrap}>
        {items.map(([n, label], i) => (
          <Parallax key={n} className={s.stat} depth={rowDepth(i, 4)} fadeOut={false}>
            <b>{n}</b>
            <span>{label}</span>
          </Parallax>
        ))}
        <p className={s.src}>
          {t.src}{" "}
          <a href="https://cliffpop.com/news/brazil-mexico-latin-america-microdrama-expansion-2026" target="_blank" rel="noopener noreferrer">
            CliffPop
          </a>
          , 2026.
        </p>
      </div>
    </section>
  );
}

/* ---------- Section head ---------- */

function SecHead({ title, text, as = "h2" }: { title: string; text: string; as?: "h2" }) {
  const Title = as;
  return (
    <div className={s.secHead}>
      <Parallax>
        <Title>{title}</Title>
      </Parallax>
      <Parallax depth={1.3}>
        <p className={s.lead}>{text}</p>
      </Parallax>
    </div>
  );
}

/* ---------- Solutions ---------- */

function Solutions({ t }: SectionProps) {
  const cards = [
    {
      art: (
        <div className={`${s.art} ${s.s1}`}>
          <div className={s.mini} style={{ left: 20 }} />
          <div className={s.mini} style={{ left: 96, bottom: -34 }} />
          <div className={s.mini} style={{ left: 172 }} />
        </div>
      ),
      h: t.s1h,
      p: t.s1p,
      li: [t.s1a, t.s1b, t.s1c],
      f: t.s1f,
    },
    {
      art: (
        <div className={`${s.art} ${s.s2}`}>
          <div
            className={s.mini}
            style={{ left: "50%", transform: "translateX(-50%)", bottom: -10, width: 80, background: "#15111a" }}
          />
        </div>
      ),
      h: t.s2h,
      p: t.s2p,
      li: [t.s2a, t.s2b, t.s2c],
      f: t.s2f,
    },
    {
      art: (
        <div className={`${s.art} ${s.s3}`}>
          <div className={s.mini} style={{ left: 24, background: "#fff" }} />
          <div className={s.mini} style={{ right: 24, left: "auto", background: "#24406e" }} />
        </div>
      ),
      h: t.s3h,
      p: t.s3p,
      li: [t.s3a, t.s3b, t.s3c],
      f: t.s3f,
    },
  ];
  return (
    <section className={s.band} id="solutions">
      <div className={s.wrap}>
        <SecHead title={t.solh} text={t.solp} />
        <div className={s.sol}>
          {cards.map((c, i) => (
            <Parallax key={c.h} as="article" depth={rowDepth(i, 3)}>
              <div className={s.card}>
                {c.art}
                <h3>{c.h}</h3>
                <p>{c.p}</p>
                <ul>
                  {c.li.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p className={s.for}>{c.f}</p>
              </div>
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Pilot ---------- */

function Pilot({ t }: SectionProps) {
  return (
    <section className={`${s.band} ${s.noTop}`} id="pilot">
      <div className={s.wrap}>
        <SecHead title={t.plh} text={t.plp} />
        <div className={s.cols}>
          <Parallax>
            <div className={`${s.col} ${s.now}`}>
              <h3>{t.pah}</h3>
              <ul>
                <li>{t.pa1}</li>
                <li>{t.pa2}</li>
                <li>{t.pa3}</li>
              </ul>
              <a className={`${s.btn} ${s.btnV}`} href="#contact">
                {t.cta1}
              </a>
            </div>
          </Parallax>
          <Parallax depth={1.3}>
            <div className={`${s.col} ${s.next}`}>
              <h3>{t.pnh}</h3>
              <ul>
                <li>{t.pn1}</li>
                <li>{t.pn2}</li>
                <li>{t.pn3}</li>
              </ul>
            </div>
          </Parallax>
        </div>
      </div>
    </section>
  );
}

/* ---------- Technology ---------- */

const ICONS = [
  <svg key="video" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true">
    <rect x="6" y="2" width="12" height="20" rx="2" />
    <path d="M10 9l5 3-5 3z" fill="#fff" />
  </svg>,
  <svg key="banner" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M3 15l5-5 4 4 3-3 6 6" />
  </svg>,
  <svg key="campaign" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true">
    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
  </svg>,
  <svg key="email" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true">
    <path d="M3 6h18v12H3z" />
    <path d="M3 6l9 7 9-7" />
  </svg>,
];

const SNIPPET = `<script async
  src="https://cdn.topnetworks.co/genius-video.js"
  data-partner="PARTNER-ID"
  data-format="vertical"
  data-lang="es"></script>`;

function Technology({ t }: SectionProps) {
  const agents: [string, string, string][] = [
    [t.a1h, t.a1p, t.a1s],
    [t.a2h, t.a2p, t.a2s],
    [t.a3h, t.a3p, t.a3s],
    [t.a4h, t.a4p, t.a4s],
  ];
  return (
    <section className={`${s.band} ${s.tech}`} id="technology">
      <div className={s.wrap}>
        <SecHead title={t.th} text={t.tp} />
        <div className={s.agents}>
          {agents.map(([h, p, small], i) => (
            <Parallax key={h} depth={rowDepth(i, 4)}>
              <div className={s.agent}>
                <div className={s.ic}>{ICONS[i]}</div>
                <h3>{h}</h3>
                <p>{p}</p>
                <small>{small}</small>
              </div>
            </Parallax>
          ))}
        </div>
        <Parallax>
          <div className={s.impl}>
            <div>
              <h3>{t.ih}</h3>
              <ol>
                <li>{t.i1}</li>
                <li>{t.i2}</li>
                <li>{t.i3}</li>
                <li>{t.i4}</li>
              </ol>
            </div>
            <pre>{SNIPPET}</pre>
          </div>
        </Parallax>
      </div>
    </section>
  );
}

/* ---------- How it works ---------- */

const BAR_HEIGHTS = [30, 38, 35, 48, 55, 52, 64, 70, 68, 80, 86, 95];

function HowItWorks({ t }: SectionProps) {
  const reduce = useReducedMotion();
  const steps: [string, string][] = [
    [t.h1h, t.h1p],
    [t.h2h, t.h2p],
    [t.h3h, t.h3p],
    [t.h4h, t.h4p],
  ];
  const kpis: [string, string][] = [
    [t.k1, "1.2M"],
    [t.k2, "3,400"],
    [t.k3, "2:45"],
    [t.k4, "78%"],
  ];
  return (
    <section className={`${s.band} ${s.how}`} id="how">
      <div className={s.wrap}>
        <SecHead title={t.hh} text={t.hp} />
        <div className={s.steps}>
          {steps.map(([h, p], i) => (
            <Parallax key={h} depth={rowDepth(i, 4)}>
              <div className={s.step}>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            </Parallax>
          ))}
        </div>
        <Parallax>
          <div className={s.dashm} aria-label={t.dashLabel}>
            <div>
              <h3>{t.dh}</h3>
              <p className={s.dashNote}>{t.dp}</p>
              <div className={s.kp}>
                {kpis.map(([label, value]) => (
                  <div key={label}>
                    <span>{label}</span>
                    <b>{value}</b>
                  </div>
                ))}
              </div>
            </div>
            <div className={s.bars} aria-hidden="true">
              {BAR_HEIGHTS.map((h, i) => (
                <motion.i
                  key={i}
                  style={{ height: `${h}%` }}
                  initial={reduce ? false : { scaleY: 0.12 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                />
              ))}
            </div>
          </div>
        </Parallax>
      </div>
    </section>
  );
}

/* ---------- Region ---------- */

function Region({ t }: SectionProps) {
  const pairs: [string, string][] = [
    [t.r1h, t.r1p],
    [t.r2h, t.r2p],
    [t.r3h, t.r3p],
    [t.r4h, t.r4p],
  ];
  return (
    <section className={`${s.band} ${s.region}`} id="region">
      <div className={s.wrap}>
        <Parallax>
          <h2>{t.rh}</h2>
          <p className={s.lead}>{t.rp}</p>
        </Parallax>
        <div className={s.pair}>
          {pairs.map(([h, p], i) => (
            <Parallax key={h} depth={rowDepth(i, 2)}>
              <div className={s.pairItem}>
                <b>{h}</b>
                <span>{p}</span>
              </div>
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Quality ---------- */

function Quality({ t }: SectionProps) {
  const items: [string, string][] = [
    [t.q1h, t.q1p],
    [t.q2h, t.q2p],
    [t.q3h, t.q3p],
    [t.q4h, t.q4p],
  ];
  return (
    <section className={`${s.band} ${s.noTop}`} id="quality">
      <div className={s.wrap}>
        <SecHead title={t.qh} text={t.qp} />
        <div className={s.trust}>
          {items.map(([h, p], i) => (
            <Parallax key={h} className={s.trustItem} depth={rowDepth(i, 4)}>
              <h3>{h}</h3>
              <p>{p}</p>
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */

function About({ t }: SectionProps) {
  const facts: [string, string][] = [
    [t.f1, "Top Networks Inc."],
    [t.f2, t.f2v],
    [t.f3, "Andar Partners · Eficiencia Web"],
    [t.f4, "top.admin@topnetworks.co"],
  ];
  return (
    <section className={`${s.band} ${s.about}`} id="about">
      <div className={s.wrap}>
        <Parallax>
          <h2>{t.ah}</h2>
        </Parallax>
        <Parallax depth={1.3}>
          <p className={s.lead}>{t.ap}</p>
          <div className={s.facts}>
            {facts.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <b>{value}</b>
              </div>
            ))}
          </div>
        </Parallax>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

function Faq({ t }: SectionProps) {
  const qa: [string, string][] = [
    [t.fq1, t.fa1],
    [t.fq2, t.fa2],
    [t.fq3, t.fa3],
    [t.fq4, t.fa4],
    [t.fq5, t.fa5],
  ];
  return (
    <section className={`${s.band} ${s.faq}`} id="faq">
      <div className={s.wrap}>
        <Parallax>
          <h2 className={s.faqTitle}>{t.fh}</h2>
        </Parallax>
        {qa.map(([q, a]) => (
          <Parallax key={q} fadeOut={false} depth={0.6}>
            <details>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          </Parallax>
        ))}
      </div>
    </section>
  );
}

/* ---------- Contact: same EmailJS setup as the previous contact form ---------- */

const EMAILJS_SERVICE_ID = (process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "").trim();
const EMAILJS_TEMPLATE_ID = (process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "").trim();
const EMAILJS_PUBLIC_KEY = (process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "").trim();

type SendState = "idle" | "sending" | "ok" | "error";

function Contact({ t }: SectionProps) {
  const [state, setState] = useState<SendState>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const site = String(data.get("site") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const body = `Website, app or series: ${site || "—"}\n\n${message || "—"}`;

    setState("sending");
    try {
      if (!EMAILJS_PUBLIC_KEY || !EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
        // Same fallback as the previous form: open the visitor's mail client.
        const subject = encodeURIComponent(`Pilot request from ${name}`);
        const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${body}`);
        window.open(`mailto:top.admin@topnetworks.co?subject=${subject}&body=${mailBody}`, "_self");
        setState("ok");
        form.reset();
        return;
      }
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: name, from_email: email, message: body, to_email: "top.admin@topnetworks.co" },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      setState("ok");
      form.reset();
    } catch (error: unknown) {
      console.error("Contact form: EmailJS send failed", error);
      setState("error");
    }
  };

  const note = state === "ok" ? t.fok : state === "error" ? t.ferr : "";

  return (
    <section className={`${s.band} ${s.cta}`} id="contact">
      <div className={s.wrap}>
        <Parallax>
          <h2>{t.ch}</h2>
          <p className={s.lead}>{t.cp}</p>
        </Parallax>
        <Parallax depth={1.3} fadeOut={false}>
          <form className={s.form} onSubmit={onSubmit}>
            <input required name="name" autoComplete="name" placeholder={t.fn} aria-label={t.fn} />
            <input required name="email" type="email" autoComplete="email" placeholder={t.fe} aria-label={t.fe} />
            <input name="site" placeholder={t.fs} aria-label={t.fs} />
            <textarea name="message" placeholder={t.fm} aria-label={t.fm} />
            <button className={s.btn} type="submit" disabled={state === "sending"}>
              {state === "sending" ? t.fsending : t.fb}
            </button>
            <p className={s.formnote} role="status" aria-live="polite">
              {note}
            </p>
          </form>
        </Parallax>
      </div>
    </section>
  );
}
