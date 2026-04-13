"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowDown, ArrowRight } from "lucide-react"

// ─── Brand tokens ──────────────────────────────────────────────────────────
const K = {
  linen:    "#FDFBF7",
  parchment:"#F4F0E8",
  vellum:   "#E8E2D8",
  stone:    "#D6CEBF",
  gold:     "#C9A84C",
  cinnabar: "#C0392B",
  ink:      "#2C2C2A",
  inkMuted: "#8A857E",
  inkFaint: "#C4BFBA",
} as const

const GRAIN = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

// ─── Scroll-reveal hook ─────────────────────────────────────────────────────
function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return { ref, visible }
}

// ─── Aupale-style line mask reveal ─────────────────────────────────────────
// Text rises from below a hidden overflow container — the Aupale signature.
function Line({
  children,
  delay = 0,
  visible,
  className = "",
  style = {},
}: {
  children: React.ReactNode
  delay?: number
  visible: boolean
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <div style={{ overflow: "hidden", display: "block" }}>
      <div
        className={className}
        style={{
          ...style,
          transform: visible ? "translateY(0)" : "translateY(108%)",
          transition: `transform 1.05s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  )
}

// ─── Scroll fade-up reveal ──────────────────────────────────────────────────
function Reveal({
  children,
  delay = 0,
  className = "",
  style = {},
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  style?: React.CSSProperties
}) {
  const { ref, visible } = useReveal()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms,
                     transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  )
}

// ─── Growing line element ───────────────────────────────────────────────────
function GrowLine({
  visible,
  delay = 0,
  color = K.cinnabar,
  vertical = false,
}: {
  visible: boolean
  delay?: number
  color?: string
  vertical?: boolean
}) {
  return (
    <div
      style={{
        background: color,
        width:      vertical ? "1px" : (visible ? "100%" : "0%"),
        height:     vertical ? (visible ? "100%" : "0%") : "1px",
        transition: `width 1.2s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms,
                     height 1.2s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: "width, height",
      }}
    />
  )
}

// ─── Film card ──────────────────────────────────────────────────────────────
// Uses the real wedding photo + CSS filters to demonstrate each film stock.
// The same image rendered through three different filters shows couples exactly
// what their Tapestry will look like before committing.
function FilmCard({
  name,
  tagline,
  ref: cultural,
  cssFilter,
  isDefault,
  delay,
  visible,
}: {
  name: string
  tagline: string
  ref: string
  cssFilter: string
  isDefault?: boolean
  delay: number
  visible: boolean
}) {
  return (
    <div
      style={{
        opacity:    visible ? 1 : 0,
        transform:  visible ? "translateY(0) rotate(0deg)" : "translateY(40px) rotate(2deg)",
        transition: `opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms,
                     transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      <div
        className="group flex flex-col overflow-hidden rounded-2xl transition-transform duration-500 hover:-translate-y-2"
        style={{
          background: K.linen,
          border: isDefault ? `1.5px solid ${K.gold}` : `1px solid ${K.vellum}`,
          boxShadow: "0 8px 40px -8px rgba(44,44,42,0.12)",
        }}
      >
        {/* Photo with film filter applied */}
        <div className="relative h-56 w-full overflow-hidden">
          <img
            src="/knotory-film-base.jpg"
            alt={`${name} film stock preview`}
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            style={{ filter: cssFilter }}
          />
          {/* Film grain overlay */}
          <div
            className="absolute inset-0 opacity-[0.18]"
            style={{ backgroundImage: GRAIN, mixBlendMode: "overlay" }}
          />
          {/* Torn paper bottom edge */}
          <div
            className="absolute bottom-0 left-0 right-0 h-5"
            style={{
              background: K.linen,
              clipPath: "polygon(0 100%,2% 0,6% 80%,10% 10%,14% 70%,20% 5%,25% 85%,30% 15%,35% 75%,42% 0,48% 90%,54% 5%,60% 80%,66% 10%,72% 70%,78% 0,84% 85%,90% 15%,95% 75%,100% 0,100% 100%)",
            }}
          />
          {/* Film name watermark on image */}
          <div
            className="absolute bottom-6 left-4 text-xs uppercase tracking-[0.18em]"
            style={{ color: "rgba(255,255,255,0.7)", textShadow: "0 1px 4px rgba(0,0,0,0.3)" }}
          >
            {name}
          </div>
          {isDefault && (
            <div
              className="absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide"
              style={{ background: `${K.gold}CC`, color: K.ink, backdropFilter: "blur(8px)" }}
            >
              Default
            </div>
          )}
        </div>

        {/* Meta */}
        <div className="flex flex-col gap-2 p-5 pb-6">
          <p className="font-display text-xl font-medium italic" style={{ color: K.ink }}>
            {name}
          </p>
          <p className="text-sm" style={{ color: K.inkMuted }}>{tagline}</p>
          <p className="text-xs" style={{ color: K.inkFaint }}>{cultural}</p>
        </div>
      </div>
    </div>
  )
}

// ─── Main component ─────────────────────────────────────────────────────────
export function Landing3() {
  // Hero animation triggers on mount
  const [heroVisible, setHeroVisible] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 80)
    return () => clearTimeout(t)
  }, [])

  // Section reveals
  const philosophy = useReveal(0.1)
  const films      = useReveal(0.08)
  const ritual     = useReveal(0.08)
  const pricing    = useReveal(0.08)
  const manifesto  = useReveal(0.15)

  return (
    <main
      className="relative"
      style={{ background: K.linen, color: K.ink }}
    >
      {/* ── Global grain overlay ──────────────────────────────────────── */}
      <div
        className="pointer-events-none fixed inset-0 z-50"
        style={{ backgroundImage: GRAIN, opacity: 0.028 }}
        aria-hidden
      />

      {/* ── Navigation ─────────────────────────────────────────────────── */}
      <nav
        className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between px-6 py-5 sm:px-10 lg:px-16"
        style={{
          background:    `${K.linen}D8`,
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          opacity:    heroVisible ? 1 : 0,
          transform:  heroVisible ? "translateY(0)" : "translateY(-12px)",
          transition: "opacity 0.7s ease 200ms, transform 0.7s ease 200ms",
        }}
      >
        <span
          className="font-display text-xl tracking-tight"
          style={{ color: K.ink, fontStyle: "italic" }}
        >
          Knotory
        </span>
        <div className="flex items-center gap-6">
          <a
            href="#films"
            className="hidden text-xs font-medium uppercase tracking-[0.15em] transition-opacity hover:opacity-50 sm:block"
            style={{ color: K.inkMuted }}
          >
            Catalog
          </a>
          <a
            href="#pricing"
            className="hidden text-xs font-medium uppercase tracking-[0.15em] transition-opacity hover:opacity-50 sm:block"
            style={{ color: K.inkMuted }}
          >
            Pricing
          </a>
          <Link
            href="/login"
            className="rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.12em] transition-opacity hover:opacity-75"
            style={{ background: K.ink, color: K.linen }}
          >
            Begin
          </Link>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── HERO ───────────────────────────────────────────────────────── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <section
        className="relative flex min-h-screen flex-col items-center justify-center px-6 sm:px-10 lg:px-16"
        style={{ background: K.linen }}
      >
        {/* Full-bleed venue photograph */}
        <img
          src="/knotory-hero.jpg"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover object-center"
          style={{ opacity: 0.45 }}
        />

        {/* Directional overlay — linen solid on left (text readability),
            fades to transparent right (image visible) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(108deg,
              ${K.linen} 0%,
              ${K.linen}F0 35%,
              ${K.linen}B0 55%,
              ${K.linen}60 70%,
              transparent 100%)`,
          }}
        />

        {/* Bottom fade for scroll indicator legibility */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-32"
          style={{
            background: `linear-gradient(to bottom, transparent, ${K.linen}CC)`,
          }}
        />

        {/* Red Thread spine */}
        <div
          className="pointer-events-none absolute bottom-0 top-0 hidden lg:block"
          style={{
            left:       "2.5rem",
            width:      "1px",
            background: `linear-gradient(to bottom, transparent 0%, ${K.cinnabar}35 20%, ${K.cinnabar}35 80%, transparent 100%)`,
          }}
          aria-hidden
        />

        <div className="relative z-10 w-full max-w-5xl">
          {/* Eyebrow */}
          <Line visible={heroVisible} delay={60} className="mb-8">
            <p
              className="text-xs font-medium uppercase tracking-[0.25em]"
              style={{ color: K.cinnabar }}
            >
              Wedding Film House · Singapore
            </p>
          </Line>

          {/* Main headline — three lines, staggered */}
          <h1
            className="font-display font-light leading-[1.04] tracking-tight"
            style={{
              fontSize: "clamp(3rem, 9vw, 8rem)",
              color: K.ink,
            }}
          >
            <Line visible={heroVisible} delay={140}>
              <span>Your wedding,</span>
            </Line>
            <Line visible={heroVisible} delay={260}>
              <em>captured on</em>
            </Line>
            <Line visible={heroVisible} delay={380}>
              <span>a single film.</span>
            </Line>
          </h1>

          {/* Divider line */}
          <div className="my-10">
            <GrowLine visible={heroVisible} delay={550} color={`${K.cinnabar}40`} />
          </div>

          {/* Sub-paragraph + CTA */}
          <div
            className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
            style={{
              opacity:    heroVisible ? 1 : 0,
              transform:  heroVisible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.9s cubic-bezier(0.22,1,0.36,1) 640ms, transform 0.9s cubic-bezier(0.22,1,0.36,1) 640ms",
            }}
          >
            <p
              className="max-w-[38ch] text-base leading-[1.8] sm:text-lg"
              style={{ color: K.inkMuted }}
            >
              The couple commissions one cinematic stock. Every guest shoots on
              it. The gallery develops — it does not upload.
            </p>
            <Link
              href="/login"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium transition-opacity hover:opacity-80"
              style={{ background: K.cinnabar, color: "#fff" }}
            >
              Begin your story
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
          style={{
            opacity:    heroVisible ? 0.45 : 0,
            transition: "opacity 1s ease 1200ms",
          }}
        >
          <p className="text-xs uppercase tracking-[0.2em]" style={{ color: K.inkMuted }}>
            Scroll
          </p>
          <ArrowDown
            className="size-4 animate-bounce"
            style={{ color: K.inkMuted, animationDuration: "2s" }}
          />
        </div>
      </section>

      {/* ── Cinematic strip — venue image full bleed, no text ──────────── */}
      <div
        className="relative overflow-hidden"
        style={{ height: "38vh", minHeight: "220px", maxHeight: "380px" }}
      >
        <img
          src="/knotory-hero.jpg"
          alt="Wedding reception venue"
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            objectPosition: "center 40%",
            filter: "brightness(0.92) saturate(0.80) contrast(1.05)",
          }}
        />
        {/* Grain */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: GRAIN }}
        />
        {/* Top + bottom fade */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, ${K.linen} 0%, transparent 15%, transparent 85%, ${K.parchment} 100%)`,
          }}
        />
      </div>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── PHILOSOPHY ─────────────────────────────────────────────────── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <section
        ref={philosophy.ref}
        className="flex min-h-screen flex-col justify-center px-6 py-28 sm:px-10 lg:px-16"
        style={{ background: K.parchment }}
      >
        <div className="mx-auto w-full max-w-5xl">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_400px] lg:gap-24">
            {/* Left — large statement */}
            <div>
              <Line visible={philosophy.visible} delay={0}>
                <p
                  className="text-xs font-medium uppercase tracking-[0.25em]"
                  style={{ color: K.cinnabar }}
                >
                  The idea, sharpened
                </p>
              </Line>

              <div
                className="mt-7 font-display font-light italic leading-[1.1] tracking-tight"
                style={{
                  fontSize: "clamp(2.2rem, 5.5vw, 4.5rem)",
                  color: K.ink,
                }}
              >
                <Line visible={philosophy.visible} delay={80}>
                  <span>Not a tool.</span>
                </Line>
                <Line visible={philosophy.visible} delay={180}>
                  <span>Not a photo feed.</span>
                </Line>
                <Line visible={philosophy.visible} delay={280}>
                  <span style={{ color: K.cinnabar }}>A ritual.</span>
                </Line>
              </div>

              <div className="mt-10">
                <GrowLine visible={philosophy.visible} delay={420} color={K.cinnabar} />
              </div>
            </div>

            {/* Right — image + paragraphs */}
            <div className="flex flex-col justify-center gap-8">
              {/* Editorial detail image */}
              <Reveal delay={60}>
                <div
                  className="relative overflow-hidden rounded-xl"
                  style={{
                    border: `1px solid ${K.vellum}`,
                    boxShadow: "0 12px 48px -8px rgba(44,44,42,0.15)",
                  }}
                >
                  <img
                    src="/knotory-detail.jpg"
                    alt="Wedding invitation on linen paper with dried flower"
                    className="h-48 w-full object-cover object-center"
                    style={{ filter: "brightness(1.04) saturate(0.85) contrast(0.96)" }}
                  />
                  {/* Subtle grain */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-10"
                    style={{ backgroundImage: GRAIN }}
                  />
                </div>
              </Reveal>

              {[
                {
                  title: "The film is the identity.",
                  body: "One stock per wedding. Every guest's photo carries the same visual soul. The Tapestry has no inconsistencies — it looks like it was shot by one photographer with one roll.",
                },
                {
                  title: "The gallery develops.",
                  body: "Photos don't upload. They develop. The fog clears. The image appears. The language of technology is replaced by the language of film.",
                },
                {
                  title: "The day lives past midnight.",
                  body: "Instant or delayed reveal. The couple can choose to let the gallery materialise during the reception, or hold every image until the morning after.",
                },
              ].map((item, i) => (
                <Reveal key={item.title} delay={i * 120 + 180}>
                  <p
                    className="mb-1.5 font-display text-base font-medium"
                    style={{ color: K.ink }}
                  >
                    {item.title}
                  </p>
                  <p className="text-sm leading-[1.8]" style={{ color: K.inkMuted }}>
                    {item.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── FILM CATALOG ───────────────────────────────────────────────── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <section
        id="films"
        ref={films.ref}
        className="flex min-h-screen flex-col justify-center px-6 py-28 sm:px-10 lg:px-16"
        style={{ background: K.linen }}
      >
        <div className="mx-auto w-full max-w-5xl">
          {/* Section header */}
          <div className="mb-16">
            <Line visible={films.visible} delay={0}>
              <p
                className="text-xs font-medium uppercase tracking-[0.25em]"
                style={{ color: K.cinnabar }}
              >
                The Boutique Catalog
              </p>
            </Line>
            <div
              className="mt-5 font-display font-light leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(2.4rem, 6vw, 5rem)", color: K.ink }}
            >
              <Line visible={films.visible} delay={80}>
                <span>Commission </span>
                <em>your film.</em>
              </Line>
            </div>
            <Reveal delay={220}>
              <p
                className="mt-5 max-w-[46ch] text-sm leading-[1.8]"
                style={{ color: K.inkMuted }}
              >
                Three films at launch. One stock per wedding. Every guest's
                photo shares the same visual soul — no inconsistencies,
                no filter-switching, no compromise.
              </p>
            </Reveal>
          </div>

          {/* Film cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <FilmCard
              name="Hanji White"
              tagline="Clean. Luminous. Considered."
              ref="Modern Seoul · Art Gallery · Zen Matte"
              cssFilter="brightness(1.14) saturate(0.58) contrast(0.92) hue-rotate(-3deg)"
              isDefault
              delay={0}
              visible={films.visible}
            />
            <FilmCard
              name="Sakura Silk"
              tagline="Soft. Airy. Desaturated."
              ref="Spring in Kyoto · Romantic Minimalist"
              cssFilter="brightness(1.10) saturate(0.62) contrast(0.87) hue-rotate(340deg) sepia(0.08)"
              delay={120}
              visible={films.visible}
            />
            <FilmCard
              name="Amber Halation"
              tagline="Golden. Glowing. Timeless."
              ref="Golden Hour · Retro Film · Kodak 1974"
              cssFilter="brightness(1.06) saturate(1.05) contrast(0.95) sepia(0.22) hue-rotate(8deg)"
              delay={240}
              visible={films.visible}
            />
          </div>

          <Reveal delay={400}>
            <p
              className="mt-7 text-xs tracking-wide"
              style={{ color: `${K.inkMuted}70` }}
            >
              Silver Halide · Cinnabar Noir · Kundan Gold — arriving soon
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── THE RITUAL ─────────────────────────────────────────────────── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <section
        ref={ritual.ref}
        className="flex min-h-screen flex-col justify-center px-6 py-28 sm:px-10 lg:px-16"
        style={{ background: K.ink }}
      >
        <div className="mx-auto w-full max-w-5xl">
          <div className="mb-16">
            <Line visible={ritual.visible} delay={0}>
              <p
                className="text-xs font-medium uppercase tracking-[0.25em]"
                style={{ color: `${K.stone}90` }}
              >
                The ritual
              </p>
            </Line>
            <div
              className="mt-5 font-display font-light italic leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(2.4rem, 6vw, 5rem)", color: K.linen }}
            >
              <Line visible={ritual.visible} delay={80}>
                <span>Three gestures.</span>
              </Line>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-0 lg:grid-cols-3">
            {[
              {
                n: "01",
                title: "Commission your film",
                body: "Choose one stock from the Boutique Catalog. Configure the reveal timing, the shutter count, and your table QR cards. The Knot goes live.",
              },
              {
                n: "02",
                title: "Guests scan at the door",
                body: "QR codes on each table. Guests enter their name, pick up the camera, and shoot on your film. No app. No account. No friction.",
              },
              {
                n: "03",
                title: "The Tapestry develops",
                body: "Photos materialize in a living gallery — film-textured, slightly rotated, assembled rather than generated. Instant or delayed reveal.",
              },
            ].map((step, i) => (
              <Reveal key={step.n} delay={i * 140}>
                <div
                  className="flex gap-6 border-t py-10 lg:flex-col lg:gap-5 lg:pr-10"
                  style={{ borderColor: `${K.stone}22` }}
                >
                  <p
                    className="shrink-0 font-display text-5xl font-light italic leading-none"
                    style={{ color: `${K.cinnabar}60` }}
                  >
                    {step.n}
                  </p>
                  <div>
                    <p
                      className="mb-3 font-display text-lg font-medium"
                      style={{ color: K.linen }}
                    >
                      {step.title}
                    </p>
                    <p className="text-sm leading-[1.8]" style={{ color: K.stone }}>
                      {step.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── PRICING ────────────────────────────────────────────────────── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <section
        id="pricing"
        ref={pricing.ref}
        className="flex min-h-screen flex-col justify-center px-6 py-28 sm:px-10 lg:px-16"
        style={{ background: K.parchment }}
      >
        <div className="mx-auto w-full max-w-5xl">
          <div className="mb-16">
            <Line visible={pricing.visible} delay={0}>
              <p
                className="text-xs font-medium uppercase tracking-[0.25em]"
                style={{ color: K.cinnabar }}
              >
                Commission
              </p>
            </Line>
            <div
              className="mt-5 font-display font-light leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(2.4rem, 6vw, 5rem)", color: K.ink }}
            >
              <Line visible={pricing.visible} delay={80}>
                <span>Your </span>
                <em>Knot.</em>
              </Line>
            </div>
            <Reveal delay={200}>
              <p
                className="mt-5 max-w-[44ch] text-sm leading-[1.8]"
                style={{ color: K.inkMuted }}
              >
                Less than a photobooth. Less than a floral centrepiece. Less
                than a wedding cake cutting fee.
              </p>
            </Reveal>
          </div>

          {/* Tier cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* Atelier Preview */}
            <Reveal delay={0}>
              <div
                className="flex h-full flex-col rounded-2xl p-7"
                style={{
                  background: K.linen,
                  border: `1px solid ${K.vellum}`,
                }}
              >
                <p className="mb-2 text-xs uppercase tracking-widest" style={{ color: K.inkMuted }}>
                  Atelier Preview
                </p>
                <p className="font-display text-4xl font-light italic" style={{ color: K.inkFaint }}>
                  Free
                </p>
                <p className="mt-2 mb-8 font-display text-sm italic" style={{ color: K.inkMuted }}>
                  Try the experience
                </p>
                <ul className="mb-8 flex-1 space-y-3">
                  {["20 moments", "24-hour expiry", "Watermarked"].map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm" style={{ color: K.inkMuted }}>
                      <span style={{ color: K.stone, lineHeight: "1.6" }}>—</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/login"
                  className="block rounded-full py-3 text-center text-xs font-medium uppercase tracking-[0.12em] transition-opacity hover:opacity-70"
                  style={{ background: K.vellum, color: K.ink }}
                >
                  Start a preview
                </Link>
              </div>
            </Reveal>

            {/* Boutique */}
            <Reveal delay={120}>
              <div
                className="flex h-full flex-col rounded-2xl p-7"
                style={{
                  background: K.linen,
                  border: `1px solid ${K.vellum}`,
                }}
              >
                <p className="mb-2 text-xs uppercase tracking-widest" style={{ color: K.inkMuted }}>
                  Boutique
                </p>
                <p className="font-display text-4xl font-light" style={{ color: K.ink }}>
                  S$49
                </p>
                <p className="mt-2 mb-8 font-display text-sm italic" style={{ color: K.inkMuted }}>
                  A quiet collection of your closest moments
                </p>
                <ul className="mb-8 flex-1 space-y-3">
                  {["Up to 200 moments", "1 curated film", "Full gallery + downloads", "90-day gallery access"].map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm" style={{ color: K.inkMuted }}>
                      <span style={{ color: K.cinnabar, lineHeight: "1.6" }}>—</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/login"
                  className="block rounded-full py-3 text-center text-xs font-medium uppercase tracking-[0.12em] transition-opacity hover:opacity-70"
                  style={{ background: K.vellum, color: K.ink }}
                >
                  Commission Boutique
                </Link>
              </div>
            </Reveal>

            {/* Heritage */}
            <Reveal delay={240}>
              <div
                className="relative flex h-full flex-col rounded-2xl p-7"
                style={{ background: K.ink }}
              >
                <div
                  className="absolute -top-3.5 left-7 rounded-full px-3.5 py-0.5 text-xs font-medium"
                  style={{ background: K.gold, color: K.ink }}
                >
                  Most chosen
                </div>
                <p className="mb-2 text-xs uppercase tracking-widest" style={{ color: K.stone }}>
                  Heritage
                </p>
                <p className="font-display text-4xl font-light" style={{ color: K.linen }}>
                  S$99
                </p>
                <p className="mt-2 mb-8 font-display text-sm italic" style={{ color: K.stone }}>
                  Your wedding, preserved as a complete film
                </p>
                <ul className="mb-8 flex-1 space-y-3">
                  {[
                    "Up to 1,000 moments",
                    "1 curated film",
                    "Full gallery + downloads",
                    "Print Kit — QR table cards",
                    "12-month gallery access",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm" style={{ color: K.vellum }}>
                      <span style={{ color: K.gold, lineHeight: "1.6" }}>—</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/login"
                  className="block rounded-full py-3 text-center text-xs font-medium uppercase tracking-[0.12em] transition-opacity hover:opacity-85"
                  style={{ background: K.cinnabar, color: "#fff" }}
                >
                  Commission Heritage
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={380}>
            <p className="mt-6 text-xs" style={{ color: `${K.inkMuted}80` }}>
              All prices in SGD · Upgrade at any time without losing settings or photos
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── MANIFESTO ──────────────────────────────────────────────────── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <section
        ref={manifesto.ref}
        className="flex min-h-[80vh] flex-col items-center justify-center px-6 py-28 sm:px-10 lg:px-16"
        style={{ background: K.linen }}
      >
        <div className="mx-auto w-full max-w-4xl text-center">
          {/* Cinnabar thread descending */}
          <Reveal>
            <div
              className="mx-auto mb-14 w-px"
              style={{
                height:     "80px",
                background: `linear-gradient(to bottom, transparent, ${K.cinnabar})`,
              }}
            />
          </Reveal>

          <div
            className="font-display font-light italic leading-[1.15] tracking-tight"
            style={{ fontSize: "clamp(1.8rem, 4.5vw, 3.8rem)", color: K.ink }}
          >
            <Line visible={manifesto.visible} delay={0}>
              <span>"Knotory is not a photo-sharing app</span>
            </Line>
            <Line visible={manifesto.visible} delay={120}>
              <span>with a wedding skin.</span>
            </Line>
            <Line visible={manifesto.visible} delay={240}>
              <span>It is a </span>
              <span style={{ color: K.cinnabar }}>memory-making ritual</span>
            </Line>
            <Line visible={manifesto.visible} delay={360}>
              <span>that uses technology</span>
            </Line>
            <Line visible={manifesto.visible} delay={480}>
              <span>as its medium."</span>
            </Line>
          </div>

          {/* Thread ascending */}
          <Reveal delay={600}>
            <div
              className="mx-auto mt-14 mb-14 w-px"
              style={{
                height:     "80px",
                background: `linear-gradient(to bottom, ${K.cinnabar}, transparent)`,
              }}
            />
          </Reveal>

          <Reveal delay={700}>
            <Link
              href="/login"
              className="inline-flex items-center gap-3 rounded-full px-9 py-4 text-sm font-medium transition-opacity hover:opacity-80"
              style={{ background: K.cinnabar, color: "#fff" }}
            >
              Begin your story
              <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer
        className="flex flex-col items-center justify-between gap-3 px-6 py-8 sm:flex-row sm:px-10 lg:px-16"
        style={{ borderTop: `1px solid ${K.vellum}` }}
      >
        <span className="font-display text-sm italic" style={{ color: K.inkMuted }}>
          Knotory
        </span>
        <p className="text-xs" style={{ color: `${K.inkMuted}70` }}>
          © 2026 · Made in Singapore · One wedding, one film.
        </p>
      </footer>
    </main>
  )
}
