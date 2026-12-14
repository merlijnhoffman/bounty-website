import Image from "next/image";
import { content, type Locale } from "@/lib/content";

/**
 * Illustrative phone mockups drawn with HTML/CSS (no screenshots needed).
 * TODO: replace with real App Store screenshots later — drop PNGs into /public and swap the
 * <PhoneFrame> children for <Image src="/screens/radar.png" ... />.
 */

export function PhoneFrame({
  children,
  className = "",
  label,
}: {
  children: React.ReactNode;
  className?: string;
  label: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative aspect-[9/18.5] w-full overflow-hidden rounded-[2.4rem] border-[6px] border-[#2a2a2e] bg-[#111114] shadow-glow ${className}`}
    >
      <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
      <div className="h-full w-full pt-9">{children}</div>
    </div>
  );
}

export function RadarScreen({ locale }: { locale: Locale }) {
  const s = content[locale].screens;
  const dots = [
    { x: "28%", y: "30%", c: "bg-amber" },
    { x: "70%", y: "24%", c: "bg-teal" },
    { x: "76%", y: "66%", c: "bg-amber" },
    { x: "34%", y: "74%", c: "bg-teal" },
  ];
  return (
    <div className="flex h-full flex-col px-4 pb-5">
      <div className="flex items-center justify-between">
        <span className="font-display text-sm font-bold italic text-ink">{s.radar}</span>
        <span className="flex items-center gap-1.5 rounded-full bg-live/15 px-2 py-0.5 text-[10px] font-bold text-live">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-live" />
          {s.live}
        </span>
      </div>

      <div className="relative mx-auto my-auto aspect-square w-full max-w-[210px]">
        <div className="absolute inset-0 rounded-full border border-line-light" />
        <div className="absolute inset-[16%] rounded-full border border-line-light" />
        <div className="absolute inset-[32%] rounded-full border border-line-light" />
        <div className="absolute inset-[44%] rounded-full border border-amber/60" />
        <div className="absolute left-0 right-0 top-1/2 h-px bg-line" />
        <div className="absolute bottom-0 left-1/2 top-0 w-px bg-line" />
        <div
          className="absolute inset-0 animate-sweep rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg, rgba(250,176,28,0.35), rgba(250,176,28,0) 28%, rgba(250,176,28,0) 100%)",
          }}
        />
        {dots.map((d, i) => (
          <span
            key={i}
            className={`absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${d.c}`}
            style={{ left: d.x, top: d.y }}
          />
        ))}
        <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink ring-4 ring-ink/20" />
      </div>

      <div className="rounded-xl border border-line bg-card px-3 py-2.5 text-center">
        <p className="font-display text-xl font-bold italic text-amber">4</p>
        <p className="text-[11px] text-ink-2">{s.nearby}</p>
      </div>
    </div>
  );
}

export function ClueScreen({ locale }: { locale: Locale }) {
  const s = content[locale].screens;
  return (
    <div className="flex h-full flex-col gap-3 px-4 pb-5">
      <span className="text-xs font-bold tracking-wide text-ink">{s.clue}</span>
      <div className="rounded-2xl border border-line bg-card p-3">
        <div className="mb-3 h-24 rounded-xl bg-gradient-to-br from-amber-dark/40 via-card to-teal/30" />
        <p className="text-[13px] leading-5 text-ink">{s.clueText}</p>
      </div>
      <div className="rounded-2xl border border-line bg-card p-3">
        <p className="text-[11px] text-ink-2">{s.distance}</p>
        <p className="mt-0.5 text-3xl font-black text-amber">240 m</p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
          <div className="h-full w-[68%] rounded-full bg-amber" />
        </div>
      </div>
      <div className="mt-auto flex items-center justify-between rounded-xl border border-amber/30 bg-amber/10 px-3 py-2.5">
        <span className="text-xs font-semibold text-amber">{s.connect}</span>
        <span className="text-[11px] text-ink-2">
          {s.tokens}: <strong className="text-ink">2/3</strong>
        </span>
      </div>
    </div>
  );
}

export function PrizeScreen({ locale }: { locale: Locale }) {
  const s = content[locale].screens;
  return (
    <div className="flex h-full flex-col items-center gap-2 px-4 pb-5 text-center">
      <span className="flex items-center gap-1.5 rounded-full bg-live/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-live">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-live" />
        {s.live} · {s.prize.toUpperCase()}
      </span>
      <Image
        src="/prize-pot.png"
        alt=""
        width={480}
        height={445}
        className="mt-2 h-auto w-[78%]"
        sizes="200px"
      />
      <p className="font-display text-4xl font-bold italic text-amber">€1,250</p>
      <p className="text-[11px] text-ink-2">
        <strong className="text-ink">112</strong> {s.hunters}
      </p>
      <div className="mt-auto w-full rounded-xl border border-line bg-card px-3 py-2 text-[11px] text-ink-2">
        €250 + €10 × 100
      </div>
    </div>
  );
}

const huntLabels = {
  en: { sub: "Urban scavenger hunt", next: "Next hunt", location: "Location", country: "Spain", starts: "Starts in" },
  nl: { sub: "Urban scavenger hunt", next: "Volgende jacht", location: "Locatie", country: "Spanje", starts: "Begint over" },
} as const;

/** Mirrors the app's home screen: BOUNTY title + amber "next hunt" card. */
export function HuntScreen({ locale }: { locale: Locale }) {
  const l = huntLabels[locale] ?? huntLabels.en;
  return (
    <div className="flex h-full flex-col px-3 pb-4 text-center">
      <p className="font-display text-2xl font-bold italic tracking-[0.12em] text-ink">BOUNTY</p>
      <p className="mt-0.5 text-[7px] font-semibold uppercase tracking-[0.3em] text-ink-2">{l.sub}</p>

      <div className="mt-3 flex flex-1 flex-col rounded-2xl bg-amber-card p-2.5">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-alert px-2 py-0.5 text-[7px] font-black uppercase tracking-[0.2em] text-white">
            {l.next}
          </span>
          <span className="rounded-full bg-black/25 px-2 py-0.5 font-display text-[10px] font-bold italic text-white">
            €1,250
          </span>
        </div>
        <p className="mt-3 text-[7px] font-bold uppercase tracking-[0.3em] text-white/60">{l.location}</p>
        <p className="font-display text-2xl font-bold italic text-white">Madrid</p>
        <p className="text-[9px] font-semibold text-white/80">{l.country}</p>
        <div className="mt-3 rounded-xl border border-black/10 bg-black/25 py-2">
          <p className="text-[7px] font-bold uppercase tracking-[0.3em] text-white/60">{l.starts}</p>
          <p className="mt-0.5 text-sm font-black tabular-nums text-white">02d 14h 37m</p>
        </div>
        <div className="mt-auto rounded-xl bg-black/25 px-2 py-2 text-left">
          <p className="font-display text-[10px] font-bold italic text-white">✓ Ticket</p>
          <div className="mt-1 h-1 w-2/3 rounded-full bg-white/30" />
        </div>
      </div>
    </div>
  );
}
