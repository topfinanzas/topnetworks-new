"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { COPY, HTML_LANG, type HomeCopy, type Lang } from "@/content/home-i18n";
import { Nav, PRIVACY_PATH, SiteFooter, TERMS_PATH, langHash } from "./Chrome";
import Parallax, { useLayerDrift } from "./Parallax";
import s from "./home.module.css";

/** Depth for the i-th item of a grid row: neighbours arrive slightly out of step. */
function rowDepth(i: number, perRow: number): number {
  return 1 + (i % perRow) * 0.22;
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

/** Image paths of the illustrative examples (Unsplash License photos). */
const IMG = {
  microdrama: "/images/home/microdrama.jpg",
  microdramaNext: "/images/home/microdrama-next.jpg",
  adSerum: "/images/home/ad-serum.jpg",
  articleRio: "/images/home/article-rio.jpg",
  articleIpanema: "/images/home/article-ipanema.jpg",
};

/** The language comes from the route: / (es), /en, /pt. */
export default function HomePage({ lang }: { lang: Lang }) {
  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
    // Old links used /#en and /#pt: send them to the indexable routes.
    const h = window.location.hash.slice(1);
    if (lang === "es" && (h === "en" || h === "pt")) window.location.replace(`/${h}`);
  }, [lang]);

  return (
    <div className={s.page}>
      <title>{t.metaTitle}</title>
      <Nav t={t} lang={lang} variant="home" />
      <main>
        <Hero t={t} />
        <Stats t={t} />
        <Solutions t={t} />
        <Example t={t} />
        <Pilot t={t} />
        <Technology t={t} />
        <HowItWorks t={t} />
        <Region t={t} />
        <Quality t={t} />
        <About t={t} />
        <Faq t={t} />
        <Contact t={t} lang={lang} />
      </main>
      <SiteFooter t={t} lang={lang} />
    </div>
  );
}

interface SectionProps {
  t: HomeCopy;
}

/* ---------- Hero: copy and three phones drift at different speeds ---------- */

/** Entry animation runs in CSS (see .intro), so the hero is visible before JS hydrates. */
function introStyle(i: number): CSSProperties {
  return { "--i": i } as CSSProperties;
}

function Hero({ t }: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const copyY = useLayerDrift(scrollYProgress, 70);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, reduce ? 1 : 0.2]);
  const p1Y = useLayerDrift(scrollYProgress, -60);
  const p2Y = useLayerDrift(scrollYProgress, -130);
  const p3Y = useLayerDrift(scrollYProgress, -90);

  return (
    <header className={s.hero} id="top" ref={ref}>
      <div className={s.wrap}>
        <motion.div style={{ y: copyY, opacity: copyOpacity }}>
          <span className={`${s.kicker} ${s.intro}`} style={introStyle(0)}>
            {t.kick}
          </span>
          <h1 className={s.intro} style={introStyle(1)}>
            {t.h1}
          </h1>
          <p className={`${s.lead} ${s.intro}`} style={introStyle(2)}>
            {t.lead}
          </p>
          <div className={`${s.ctas} ${s.intro}`} style={introStyle(3)}>
            <a className={`${s.btn} ${s.btnV}`} href="#contact">
              {t.cta1}
            </a>
            <a className={`${s.btn} ${s.btnO}`} href="#solutions">
              {t.cta2}
            </a>
          </div>
        </motion.div>

        <div className={s.phones} role="img" aria-label={t.phonesLabel}>
          <motion.div className={`${s.slot} ${s.slot1}`} style={{ y: p1Y }}>
            <div className={s.intro} style={introStyle(3)}>
              <div className={`${s.phone} ${s.tiltL}`}>
                <div className={`${s.scr} ${s.md}`} style={bg(IMG.microdrama, MD_SHADE)}>
                  <StatusBar />
                  <div className={s.mdTop}>
                    <div className={s.eprog}>
                      <i className={s.on} />
                      <i className={s.on} />
                      <i className={s.on} />
                      <i />
                    </div>
                    <span className={s.chip}>{t.ph1a}</span>
                  </div>
                  <SideActions />
                  <div className={s.sheet}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={IMG.microdramaNext} alt="" width={38} height={54} />
                    <b>{t.ph1b}</b>
                    <span>{t.ph1c}</span>
                    <div className={s.unlock}>{t.ph1d}</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div className={`${s.slot} ${s.slot2}`} style={{ y: p2Y }}>
            <div className={s.intro} style={introStyle(2)}>
              <div className={`${s.phone} ${s.float}`}>
                <div className={`${s.scr} ${s.ad}`} style={bg(IMG.adSerum, AD_SHADE)}>
                  <StatusBar />
                  <div className={s.adTop}>
                    <span className={`${s.chip} ${s.chipY}`}>{t.ph2a}</span>
                    <span className={s.skip}>{t.ph2s}</span>
                  </div>
                  <div className={s.adfoot}>
                    <Brand sub={t.ph2b} />
                    <div className={s.buy}>{t.ph2c}</div>
                    <div className={s.bar3}>
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div className={`${s.slot} ${s.slot3}`} style={{ y: p3Y }}>
            <div className={s.intro} style={introStyle(4)}>
              <div className={`${s.phone} ${s.tiltR}`}>
                <div className={`${s.scr} ${s.art2}`}>
                  <StatusBar dark />
                  <div className={s.site}>
                    <GuiaViajera />
                    <span aria-hidden="true">☰</span>
                  </div>
                  <div className={s.artBody}>
                    <span className={s.cat}>{t.ph3c}</span>
                    <b className={s.ah}>{t.ph3b}</b>
                    <span className={s.by}>{t.ph3f}</span>
                    <div className={s.vid}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={IMG.articleRio} alt="" />
                      <span className={s.gt}>TOP Genius · 0:42</span>
                      <span className={s.cc}>{t.ph3d}</span>
                      <div className={s.vb}>
                        <i />
                      </div>
                    </div>
                    <p className={s.txt}>{t.ph3e}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          <span className={s.phcap}>{t.phcap}</span>
        </div>
      </div>
    </header>
  );
}

/* ---------- Phone screen pieces ---------- */

const MD_SHADE = "linear-gradient(180deg,rgba(0,0,0,.35) 0,rgba(0,0,0,0) 22%,rgba(0,0,0,0) 45%,rgba(0,0,0,.85) 100%)";
const AD_SHADE = "linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,0) 25%,rgba(0,0,0,0) 55%,rgba(0,0,0,.7))";

function bg(url: string, shade?: string, position?: string): CSSProperties {
  return {
    backgroundImage: shade ? `${shade},url(${url})` : `url(${url})`,
    ...(position ? { backgroundPosition: position } : {}),
  };
}

function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={s.sbar} style={dark ? { color: "#15111a" } : undefined} aria-hidden="true">
      <span>9:41</span>
      <span>5G ▮</span>
    </div>
  );
}

function SideActions() {
  return (
    <div className={s.side} aria-hidden="true">
      <div>
        <svg viewBox="0 0 24 24" fill="#fff">
          <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21.1 8.4 19.6 11.8 17.5 16.4 12 21 12 21z" />
        </svg>
        12,4K
      </div>
      <div>
        <svg viewBox="0 0 24 24" fill="#fff">
          <path d="M4 4h16v12H8l-4 4z" />
        </svg>
        318
      </div>
      <div>
        <svg viewBox="0 0 24 24" fill="#fff">
          <path d="M14 4l7 7-7 7v-4c-5 0-8 1.5-10 5 .5-5.5 3.5-10 10-11z" />
        </svg>
      </div>
    </div>
  );
}

/** Fictional advertiser used in the illustrative examples. */
function Brand({ sub }: { sub?: string }) {
  return (
    <div className={s.brand}>
      <i>A</i>
      <span>
        <b>Aurora Skin</b>
        {sub && <small>{sub}</small>}
      </span>
    </div>
  );
}

/** Fictional publisher used in the illustrative examples. */
function GuiaViajera() {
  return (
    <b className={s.pub}>
      Guía<em>Viajera</em>
    </b>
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
      cls: s.c1,
      art: bg(IMG.microdrama, "linear-gradient(0deg,rgba(0,0,0,.55),rgba(0,0,0,0) 60%)", "center 48%"),
      label: t.c1l,
      dark: false,
      play: false,
      pill: t.pl1,
      h: t.s1h,
      p: t.s1p,
      li: [t.s1a, t.s1b, t.s1c],
      f: t.s1f,
    },
    {
      cls: s.c2,
      art: bg(IMG.adSerum, undefined, "center 40%"),
      label: t.c2l,
      dark: true,
      play: false,
      pill: t.pl2,
      h: t.s2h,
      p: t.s2p,
      li: [t.s2a, t.s2b, t.s2c],
      f: t.s2f,
    },
    {
      cls: s.c3,
      art: bg(IMG.articleRio, "linear-gradient(0deg,rgba(0,0,0,.5),rgba(0,0,0,0) 45%)"),
      label: t.c3l,
      dark: false,
      play: true,
      pill: t.pl3,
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
              <div className={`${s.card} ${c.cls}`}>
                <div className={s.art} style={c.art} aria-hidden="true">
                  {c.play && <span className={s.play} />}
                  <span className={`${s.lab} ${c.dark ? s.labK : ""}`}>{c.label}</span>
                </div>
                <span className={s.pill}>{c.pill}</span>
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

/* ---------- Example: the formats on a real-looking publisher page ---------- */

function Example({ t }: SectionProps) {
  return (
    <section className={`${s.band} ${s.example}`} id="example">
      <div className={s.wrap}>
        <SecHead title={t.xh} text={t.xp} />
        <Parallax depth={0.8} fadeOut={false}>
          <figure className={s.laptop} role="img" aria-label={t.xlabel}>
            <div className={s.lscreen}>
              <div className={s.bro} aria-hidden="true">
                <i />
                <i />
                <i />
                <span>guiaviajera.example/brasil/rio-3-dias</span>
              </div>
              <div className={s.pubPage}>
                <div className={s.pnav}>
                  <GuiaViajera />
                  <span>
                    <span>{t.xn1}</span>
                    <span>{t.xn2}</span>
                    <span>{t.xn3}</span>
                  </span>
                </div>
                <div className={s.pgrid}>
                  <div>
                    <span className={s.cat}>{t.ph3c}</span>
                    <h3>{t.ph3b}</h3>
                    <div className={s.by}>{t.ph3f}</div>
                    <div className={s.bigvid}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={IMG.articleIpanema} alt="" loading="lazy" />
                      <span className={s.gt}>{t.xg}</span>
                      <span className={s.cc}>{t.xcc}</span>
                      <div className={s.ctrl}>
                        <span>▶</span>
                        <span>0:16</span>
                        <div className={s.tl}>
                          <i />
                        </div>
                        <span>0:42</span>
                        <span>CC</span>
                      </div>
                    </div>
                    <p className={s.ptxt}>{t.xt}</p>
                    <p className={s.ptxt}>{t.xt2}</p>
                  </div>
                  <div className={s.aside}>
                    <small>{t.xs1}</small>
                    <div className={s.vfeed} style={bg(IMG.microdrama, undefined, "center 25%")}>
                      <b>{t.xv1}</b>
                      <span>{t.xv2}</span>
                      <div className={s.nxt}>{t.xv3}</div>
                    </div>
                    <div
                      className={s.vad}
                      style={bg(IMG.adSerum, "linear-gradient(0deg,rgba(0,0,0,.6),rgba(0,0,0,0) 40%)", "center 45%")}
                    >
                      <span className={`${s.chip} ${s.chipY}`}>{t.xa1}</span>
                      <div>
                        <Brand />
                        <div className={s.buy}>{t.ph2c}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={s.lbase} />
          </figure>
        </Parallax>
        <Legend t={t} order={["video", "micro", "player"]} className={s.exLegend} />
      </div>
    </section>
  );
}

type Product = "micro" | "player" | "video";

function Legend({ t, order, className }: { t: HomeCopy; order: Product[]; className?: string }) {
  const label: Record<Product, string> = { micro: t.lg1, player: t.lg2, video: t.lg3 };
  return (
    <div className={`${s.legend} ${className ?? ""}`}>
      {order.map((p) => (
        <span key={p}>
          <i className={s[`sw_${p}`]} />
          {label[p]}
        </span>
      ))}
    </div>
  );
}

/* ---------- Pilot ---------- */

function Pilot({ t }: SectionProps) {
  return (
    <section className={s.band} id="pilot">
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
                <motion.span
                  key={i}
                  style={{ height: `${h}%` }}
                  initial={reduce ? false : { scaleY: 0.12 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Product mix shifts toward microdramas over the period. */}
                  <i className={s.sw_micro} style={{ flex: 3 + i * 0.25 }} />
                  <i className={s.sw_player} style={{ flex: 3 }} />
                  <i className={s.sw_video} style={{ flex: 4 - i * 0.15 }} />
                </motion.span>
              ))}
            </div>
            <Legend t={t} order={["micro", "player", "video"]} className={s.dashLegend} />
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

/* ---------- Contact: delivered server-side by /api/contact ---------- */

type SendState = "idle" | "sending" | "ok" | "error";

function Contact({ t, lang }: SectionProps & { lang: Lang }) {
  const [state, setState] = useState<SendState>("idle");

  // Result of a native (no-JS) submit, which the API redirects back with ?contacto=ok|error.
  useEffect(() => {
    const r = new URLSearchParams(window.location.search).get("contacto");
    if (r === "ok" || r === "error") setState(r);
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string): string => String(data.get(key) ?? "").trim();

    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: value("name"),
          email: value("email"),
          site: value("site"),
          message: value("message"),
          consent: data.get("consent") === "on",
          lang,
          company_url: value("company_url"),
        }),
      });
      if (!res.ok) throw new Error(`contact API responded ${res.status}`);
      setState("ok");
      form.reset();
    } catch (error: unknown) {
      console.error("Contact form: delivery failed", error);
      setState("error");
    }
  };

  const note = state === "ok" ? t.fok : state === "error" ? t.ferr : t.fnote;

  return (
    <section className={`${s.band} ${s.cta}`} id="contact">
      <div className={s.wrap}>
        <Parallax>
          <h2>{t.ch}</h2>
          <p className={s.lead}>{t.cp}</p>
        </Parallax>
        <Parallax depth={1.3} fadeOut={false}>
          <form className={s.form} method="post" action="/api/contact" onSubmit={onSubmit}>
            <input type="hidden" name="lang" value={lang} />
            <input required name="name" autoComplete="name" placeholder={t.fn} aria-label={t.fn} />
            <input required name="email" type="email" autoComplete="email" placeholder={t.fe} aria-label={t.fe} />
            <input name="site" placeholder={t.fs} aria-label={t.fs} />
            <textarea name="message" placeholder={t.fm} aria-label={t.fm} />
            {/* Honeypot for bots: hidden from people and assistive tech. */}
            <input
              className={s.hp}
              type="text"
              name="company_url"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <label className={s.consent}>
              <input type="checkbox" name="consent" required />
              <span>
                {t.consentPre}
                <a href={`${TERMS_PATH}${langHash(lang)}`} target="_blank" rel="noopener">
                  {t.legalTerms}
                </a>
                {t.consentMid}
                <a href={`${PRIVACY_PATH}${langHash(lang)}`} target="_blank" rel="noopener">
                  {t.legalPrivacyFull}
                </a>
                {t.consentPost}
              </span>
            </label>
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
