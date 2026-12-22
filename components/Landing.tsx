import Image from "next/image";
import Link from "next/link";
import { content, type Locale } from "@/lib/content";
import { LINKS, SITE, absoluteUrl } from "@/lib/config";
import { StoreBadge } from "./StoreBadge";


const stepIcons = [
  // gear up
  <path key="g" d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" />,
  // lock in
  <path key="l" d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />,
  // clues
  <path key="e" d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />,
  // trophy
  <path key="t" d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4" />,
];

function SpeedLine({ className = "w-16" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`speed-line ${className}`}>
      <span />
      <span />
      <span />
    </span>
  );
}

function SectionHeading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-head display mt-4 max-w-2xl text-3xl sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 max-w-xl text-ink-2">{sub}</p>}
    </div>
  );
}

const featureIcons = [
  // radar
  <path key="r" d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0M12 12 19 5M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5" />,
  // connect
  <path key="c" d="M9 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20c0-3 2.7-5 6-5s6 2 6 5M17 11a2.5 2.5 0 1 0 0-5M17 15c2.5 0 4 1.7 4 4" />,
  // pot
  <path key="p" d="M12 3v18M16.5 7.5c-.8-1.2-2.4-2-4.5-2-2.5 0-4 1.2-4 3s1.5 2.6 4 3 4 1.2 4 3-1.5 3-4 3c-2.2 0-3.9-.9-4.8-2.3" />,
  // pin
  <path key="m" d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  // bell
  <path key="b" d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16ZM10 21h4" />,
  // shield
  <path key="s" d="M12 3 5 6v5c0 4.5 3 8.2 7 10 4-1.8 7-5.5 7-10V6l-7-3ZM9 12l2 2 4-4" />,
];

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export function Landing({ locale }: { locale: Locale }) {
  const t = content[locale];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MobileApplication",
        name: SITE.name,
        operatingSystem: "iOS",
        applicationCategory: "GameApplication",
        description: t.meta.description,
        url: absoluteUrl(t.homePath),
        image: absoluteUrl("/og-image.png"),
        inLanguage: ["en", "nl", "de", "fr", "es"],
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  const langs = ["English", "Nederlands", "Deutsch", "Français", "Español"];

  return (
    <main id="main">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden">
        <Image
          src="/madrid-night.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-cover object-center opacity-25 [mask-image:linear-gradient(to_bottom,black_20%,transparent_95%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-bg/30" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full bg-amber/20 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#fab01c_1px,transparent_1px),linear-gradient(90deg,#fab01c_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_30%_30%,black,transparent_70%)]"
        />
        <div className="container-x relative grid items-center gap-14 pb-20 pt-14 lg:grid-cols-[1.05fr_1fr] lg:pb-28 lg:pt-24">
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line-light bg-card/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.3em] text-ink-2 backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-alert shadow-[0_0_8px_#FF3B30]" />
              {t.hero.eyebrow}
            </p>
            <h1 className="display mt-7 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
              <span className="sr-only">BOUNTY — </span>
              {t.hero.line1}
              <br />
              <span className="text-amber">{t.hero.line2}</span>
            </h1>
            <SpeedLine className="mt-6 w-28" />
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-2">{t.hero.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <StoreBadge locale={locale} />
              <a href="#how" className="btn-ghost">
                {t.nav.how}
              </a>
            </div>
            <p className="mt-4 text-xs text-ink-3">{t.hero.note}</p>

            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-3">
              {t.stats.map((s) => (
                <div key={s.t} className="rounded-2xl border border-line bg-card/70 p-4">
                  <dt className="display text-2xl text-amber">{s.t}</dt>
                  <dd className="mt-1 text-xs leading-5 text-ink-3">{s.d}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto flex w-full max-w-[560px] items-center justify-center">
            <div className="hidden w-[31%] translate-y-12 -rotate-6 sm:block">
              <Image
                src="/screens/clues.png"
                alt={`${t.hero.mockupLabel}: ${t.screens.clue}`}
                width={600}
                height={1298}
                sizes="180px"
                className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.8)]"
              />
            </div>
            <div className="z-10 w-[62%] sm:mx-[-5%] sm:w-[42%]">
              <Image
                src="/screens/home.png"
                alt={`${t.hero.mockupLabel}: BOUNTY Madrid`}
                width={600}
                height={1298}
                priority
                sizes="(min-width: 640px) 240px, 60vw"
                className="h-auto w-full drop-shadow-[0_40px_60px_rgba(0,0,0,0.85)]"
              />
            </div>
            <div className="ml-[-10%] w-[40%] translate-y-10 rotate-6 sm:ml-0 sm:w-[31%]">
              <Image
                src="/screens/radar.png"
                alt={`${t.hero.mockupLabel}: ${t.screens.radar}`}
                width={600}
                height={1298}
                sizes="(min-width: 640px) 180px, 40vw"
                className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.8)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ───────── How it works ───────── */}
      <section id="how" className="scroll-mt-28 border-t border-line bg-surface/50 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow={t.how.eyebrow} title={t.how.title} sub={t.how.sub} />

          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.how.steps.map((s, i) => (
              <li key={s.t} className="card relative overflow-hidden">
                <span
                  aria-hidden="true"
                  className="display pointer-events-none absolute -right-2 -top-4 text-[7rem] leading-none text-amber/[0.08]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="icon-tile relative">
                  <Icon>{stepIcons[i % stepIcons.length]}</Icon>
                </span>
                <h3 className="display relative mt-5 text-xl">{s.t}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-2">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── Inside the app ───────── */}
      <section id="screens" className="scroll-mt-28 overflow-hidden py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow={t.gallery.eyebrow} title={t.gallery.title} sub={t.gallery.sub} />
        </div>
        <ul className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:px-8 lg:px-[max(2rem,calc((100vw-72rem)/2+2rem))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <li key={n} className="w-[62vw] max-w-[260px] shrink-0 snap-center sm:w-[240px]">
              <Image
                src={`/screens/slide-${n}.jpg`}
                alt={`${t.hero.mockupLabel} ${n}`}
                width={645}
                height={1398}
                sizes="260px"
                className="h-auto w-full rounded-[1.6rem] border border-line"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── Features ───────── */}
      <section id="features" className="scroll-mt-28 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow={t.features.eyebrow} title={t.features.title} sub={t.features.sub} />

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.features.items.map((f, i) => (
              <li key={f.t} className="card transition hover:border-amber/40">
                <span className="icon-tile">
                  <Icon>{featureIcons[i]}</Icon>
                </span>
                <h3 className="display mt-5 text-xl">{f.t}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-2">{f.d}</p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-5 rounded-3xl border border-line bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="display text-xl">{t.languages.title}</h3>
              <p className="mt-1 text-sm text-ink-2">{t.languages.sub}</p>
            </div>
            <ul className="flex flex-wrap gap-2" aria-label={t.languages.title}>
              {langs.map((l) => (
                <li
                  key={l}
                  className="rounded-full border border-line-light bg-card px-3.5 py-1.5 text-xs font-semibold text-ink"
                >
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <section id="faq" className="scroll-mt-28 border-t border-line bg-surface/50 py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} />
            <p className="mt-4 text-sm text-ink-2">
              <Link href={LINKS.support} className="text-amber underline underline-offset-2 hover:text-amber-light">
                {t.footer.support}
              </Link>
              {" · "}
              <Link href={LINKS.privacy} className="text-amber underline underline-offset-2 hover:text-amber-light">
                {t.footer.privacy}
              </Link>
              {" · "}
              <Link href={LINKS.terms} className="text-amber underline underline-offset-2 hover:text-amber-light">
                {t.footer.terms}
              </Link>
            </p>
          </div>

          <div className="space-y-3">
            {t.faq.items.map((f) => (
              <details key={f.q} className="group rounded-3xl border border-line bg-card open:border-amber/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 text-left font-bold marker:hidden [&::-webkit-details-marker]:hidden">
                  <span>{f.q}</span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-amber/30 bg-amber/10 text-lg leading-none text-amber transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-sm leading-7 text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Download CTA ───────── */}
      <section id="download" className="scroll-mt-28 py-20 lg:py-28">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[2rem] bg-amber-card px-6 py-14 text-center shadow-glow-lg sm:px-12">
            <Image
              src="/logo.png"
              alt=""
              width={1000}
              height={901}
              sizes="160px"
              className="pointer-events-none absolute -bottom-10 -right-8 hidden w-56 rotate-[-8deg] opacity-20 mix-blend-multiply sm:block"
            />
            <p className="relative text-xs font-black uppercase tracking-[0.3em] text-bg/60">BOUNTY</p>
            <h2 className="display relative mt-3 text-4xl text-white drop-shadow-sm sm:text-6xl">{t.cta.title}</h2>
            <p className="relative mx-auto mt-4 max-w-xl font-medium text-bg/75">{t.cta.sub}</p>
            <div className="relative mt-8 flex justify-center">
              <StoreBadge locale={locale} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
