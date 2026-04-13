import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { absoluteUrl } from "@/lib/seo"

// ─── Knotory UI palette ────────────────────────────────────────────────────
// These are interface colors only — they do not affect photo processing.
// Photo film stocks (Hanji White, Sakura Silk, etc.) are separate in filters.md.
const K = {
  linen:    "#FDFBF7",
  parchment:"#F4F0E8",
  vellum:   "#E8E2D8",
  stone:    "#D6CEBF",
  gold:     "#C9A84C",
  cinnabar: "#C0392B",
  ink:      "#2C2C2A",
  inkMuted: "#8A857E",
} as const

// ─── Film catalog data (photo filters — not UI colors) ────────────────────
const FILMS = [
  {
    id: "hanji_white",
    name: "Hanji White",
    tagline: "Clean. Luminous. Considered.",
    ref: "Modern Seoul / Art Gallery / Zen Matte",
    gradient: "linear-gradient(160deg, #E4EEF4 0%, #D8E4EC 55%, #DEEAF0 100%)",
    swatch: "#D8E4EC",
    tags: ["Hotel ballroom", "Minimalist venue", "Zen editorial"],
    isDefault: true,
  },
  {
    id: "sakura_silk",
    name: "Sakura Silk",
    tagline: "Soft. Airy. Desaturated.",
    ref: "Spring in Kyoto / Romantic Minimalist",
    gradient: "linear-gradient(160deg, #F0D8DC 0%, #E8C8CC 55%, #EED4D8 100%)",
    swatch: "#E8C8CC",
    tags: ["Garden ceremony", "Floral arches", "Blush setting"],
    isDefault: false,
  },
  {
    id: "amber_halation",
    name: "Amber Halation",
    tagline: "Golden. Glowing. Timeless.",
    ref: "Golden Hour / Retro Film / Kodak 1974",
    gradient: "linear-gradient(160deg, #E4A850 0%, #D49248 55%, #DC9C50 100%)",
    swatch: "#D49248",
    tags: ["Evening reception", "Candlelit", "Golden hour"],
    isDefault: false,
  },
] as const

// ─── Pricing tiers ─────────────────────────────────────────────────────────
const TIERS = [
  {
    id:       "atelier",
    name:     "Atelier Preview",
    price:    null,
    sublabel: "Try the experience",
    features: ["20 moments", "24-hour expiry", "Watermarked"],
    cta:      "Start a preview",
  },
  {
    id:       "boutique",
    name:     "Boutique",
    price:    "S$49",
    sublabel: "A quiet collection of your closest moments",
    features: ["Up to 200 moments", "1 curated film", "Full gallery + downloads", "90-day gallery access"],
    cta:      "Commission Boutique",
  },
  {
    id:       "heritage",
    name:     "Heritage",
    price:    "S$99",
    sublabel: "Your wedding, preserved as a complete film",
    features: ["Up to 1,000 moments", "1 curated film", "Full gallery + downloads", "Print Kit — QR table cards", "12-month gallery access"],
    cta:      "Commission Heritage",
  },
] as const

// ─── Process steps ─────────────────────────────────────────────────────────
const STEPS = [
  {
    n:     "01",
    title: "Commission your film",
    body:  "Choose one stock from the Boutique Catalog. Configure reveal timing, shutter count, and your Print Kit. The Knot goes live.",
  },
  {
    n:     "02",
    title: "Guests scan at the door",
    body:  "QR codes on each table. Guests enter their name, pick up the camera, and shoot on your film. No app. No account. No friction.",
  },
  {
    n:     "03",
    title: "The Tapestry develops",
    body:  "Photos materialize in a living gallery — film-textured, slightly rotated, assembled rather than generated. Instant or delayed.",
  },
] as const

// ─── Grain texture (inline SVG data URI) ──────────────────────────────────
const GRAIN_BG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

export function Landing2() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type":    "WebSite",
    name:        "Knotory",
    url:         absoluteUrl("/"),
    description: "The world's first curated wedding film house — where every guest becomes a photographer, and every photograph becomes part of a living memory.",
  }

  return (
    <main style={{ background: K.linen, color: K.ink }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── Navigation ─────────────────────────────────────────────────── */}
      <nav
        className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 sm:px-10 lg:px-16"
        style={{
          background:    `${K.linen}E8`,
          backdropFilter: "blur(16px)",
          borderBottom:  `1px solid ${K.vellum}`,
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
            href="#pricing"
            className="hidden text-sm transition-opacity hover:opacity-60 sm:block"
            style={{ color: K.inkMuted }}
          >
            Pricing
          </a>
          <Link
            href="/login"
            className="rounded-full px-4 py-1.5 text-sm transition-opacity hover:opacity-80"
            style={{ background: K.vellum, color: K.ink }}
          >
            Log in
          </Link>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section className="relative flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden px-6 py-24 sm:px-10 lg:px-16">

        {/* Ambient background blobs — using UI palette tones only */}
        <div
          className="pointer-events-none absolute left-[-10%] top-[-5%] size-[600px] rounded-full opacity-40 blur-3xl"
          style={{ background: "#B8C8C0" }}
        />
        <div
          className="pointer-events-none absolute bottom-[-10%] right-[-5%] size-[400px] rounded-full opacity-30 blur-3xl"
          style={{ background: "#D4C8B8" }}
        />

        {/* Red Thread — left spine */}
        <div
          className="pointer-events-none absolute bottom-0 top-0"
          style={{
            left:       "2.5rem",
            width:      "1px",
            background: `linear-gradient(to bottom, transparent 0%, ${K.cinnabar}40 25%, ${K.cinnabar}40 75%, transparent 100%)`,
          }}
        />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_420px]">

          {/* Left — headline */}
          <div>
            <p
              className="motion-safe-fade-up mb-7 text-xs font-medium uppercase tracking-[0.22em]"
              style={{ color: K.cinnabar, animationDelay: "0ms" }}
            >
              Wedding Film House · Singapore
            </p>

            <h1
              className="motion-safe-fade-up mb-7 font-display text-[clamp(2.8rem,8vw,6rem)] font-light leading-[1.05] tracking-tight"
              style={{ color: K.ink, animationDelay: "70ms" }}
            >
              One wedding.
              <br />
              <em>One film.</em>
              <br />
              A living memory.
            </h1>

            <p
              className="motion-safe-fade-up mb-10 max-w-[42ch] text-base leading-[1.75]"
              style={{ color: K.inkMuted, animationDelay: "140ms" }}
            >
              Knotory is a boutique digital film house. The couple commissions one
              cinematic stock. Every guest shoots on it. The gallery develops — it
              does not upload.
            </p>

            <div
              className="motion-safe-fade-up flex flex-wrap items-center gap-4"
              style={{ animationDelay: "210ms" }}
            >
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-medium transition-opacity hover:opacity-85"
                style={{ background: K.cinnabar, color: "#fff" }}
              >
                Begin your story
                <ArrowRight className="size-3.5" />
              </Link>
              <a
                href="#pricing"
                className="text-sm transition-opacity hover:opacity-60"
                style={{ color: K.inkMuted }}
              >
                See pricing →
              </a>
            </div>
          </div>

          {/* Right — film stack (decorative) */}
          <div className="relative hidden h-[460px] lg:block">
            {/* Film 1 — Mist Sage (back) */}
            <div
              className="absolute overflow-hidden rounded-xl shadow-md"
              style={{
                width:     "200px",
                top:       "10px",
                right:     "140px",
                transform: "rotate(-3.5deg)",
                border:    `1px solid ${K.vellum}`,
                background: K.parchment,
                zIndex:    1,
              }}
            >
              <div className="relative h-60" style={{ background: "linear-gradient(160deg, #E4EEF4, #D8E4EC)" }}>
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: GRAIN_BG }} />
              </div>
              <div className="px-3.5 py-2.5">
                <p className="font-display text-xs italic" style={{ color: K.inkMuted }}>Hanji White</p>
              </div>
            </div>

            {/* Film 2 — Sakura Silk (middle) */}
            <div
              className="absolute overflow-hidden rounded-xl shadow-md"
              style={{
                width:     "200px",
                top:       "70px",
                right:     "20px",
                transform: "rotate(1.8deg)",
                border:    `1px solid ${K.vellum}`,
                background: K.parchment,
                zIndex:    2,
              }}
            >
              <div className="relative h-60" style={{ background: "linear-gradient(160deg, #F0D8DC, #E8C8CC)" }}>
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: GRAIN_BG }} />
              </div>
              <div className="px-3.5 py-2.5">
                <p className="font-display text-xs italic" style={{ color: K.inkMuted }}>Sakura Silk</p>
              </div>
            </div>

            {/* Film 3 — Amber Halation (front) */}
            <div
              className="absolute overflow-hidden rounded-xl shadow-lg"
              style={{
                width:     "200px",
                top:       "160px",
                right:     "175px",
                transform: "rotate(-1.2deg)",
                border:    `1.5px solid ${K.stone}`,
                background: K.parchment,
                zIndex:    3,
              }}
            >
              <div className="relative h-60" style={{ background: "linear-gradient(160deg, #E4A850, #D49248)" }}>
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: GRAIN_BG }} />
              </div>
              <div className="px-3.5 py-2.5">
                <p className="font-display text-xs italic" style={{ color: K.inkMuted }}>Amber Halation</p>
              </div>
            </div>

            {/* Film perforation strip (decorative) */}
            <div
              className="absolute bottom-6 right-3 top-6 w-4 rounded-sm opacity-25"
              style={{ border: `1px solid ${K.stone}` }}
            />
            <div className="absolute bottom-6 right-3 top-6 flex flex-col justify-around px-0.5 opacity-20">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-2 w-3 rounded-sm"
                  style={{ background: K.stone }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Film Catalog ───────────────────────────────────────────────── */}
      <section
        className="px-6 py-20 sm:px-10 lg:px-16"
        style={{ background: K.parchment }}
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <p
              className="mb-3 text-xs font-medium uppercase tracking-[0.22em]"
              style={{ color: K.cinnabar }}
            >
              The Boutique Catalog
            </p>
            <h2
              className="font-display text-4xl font-light sm:text-5xl"
              style={{ color: K.ink }}
            >
              Commission your film.
            </h2>
            <p className="mt-3 max-w-[50ch] text-sm leading-[1.75]" style={{ color: K.inkMuted }}>
              Three films at launch. One wedding, one stock. Every guest's photo
              shares the same visual soul.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FILMS.map((film) => (
              <div
                key={film.id}
                className="group flex flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1"
                style={{
                  background: K.linen,
                  border:     film.isDefault ? `1.5px solid ${K.gold}` : `1px solid ${K.vellum}`,
                }}
              >
                {/* Swatch */}
                <div
                  className="relative h-48 w-full"
                  style={{ background: film.gradient }}
                >
                  <div
                    className="absolute inset-0 opacity-[0.18]"
                    style={{ backgroundImage: GRAIN_BG }}
                  />
                  {/* Torn paper edge effect */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-3"
                    style={{
                      background: K.linen,
                      clipPath:   "polygon(0 100%, 3% 0, 7% 80%, 12% 10%, 17% 70%, 22% 5%, 28% 85%, 33% 15%, 38% 75%, 44% 0, 50% 90%, 56% 5%, 62% 80%, 67% 10%, 73% 70%, 78% 0, 84% 85%, 89% 15%, 94% 75%, 100% 0, 100% 100%)",
                    }}
                  />
                </div>

                {/* Meta */}
                <div className="flex flex-col gap-2.5 p-5">
                  {film.isDefault && (
                    <span
                      className="w-fit rounded-full px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide"
                      style={{ background: `${K.gold}22`, color: K.gold }}
                    >
                      Default
                    </span>
                  )}
                  <h3
                    className="font-display text-xl font-medium"
                    style={{ color: K.ink }}
                  >
                    {film.name}
                  </h3>
                  <p
                    className="font-display text-sm italic"
                    style={{ color: K.inkMuted }}
                  >
                    {film.tagline}
                  </p>
                  <p className="text-xs" style={{ color: `${K.inkMuted}90` }}>
                    {film.ref}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {film.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full px-2.5 py-0.5 text-xs"
                        style={{ background: K.vellum, color: K.inkMuted }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs" style={{ color: `${K.inkMuted}80` }}>
            Silver Halide · Cinnabar Noir · Kundan Gold — arriving in a future update.
          </p>
        </div>
      </section>

      {/* ── How It Works ───────────────────────────────────────────────── */}
      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14">
            <p
              className="mb-3 text-xs font-medium uppercase tracking-[0.22em]"
              style={{ color: K.cinnabar }}
            >
              The ritual
            </p>
            <h2
              className="font-display text-4xl font-light sm:text-5xl"
              style={{ color: K.ink }}
            >
              Three gestures.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-0 lg:grid-cols-3">
            {STEPS.map((step, i) => (
              <div key={step.n} className="flex gap-6 lg:flex-col lg:gap-4">
                {/* Number + connecting thread */}
                <div className="flex flex-col items-center lg:flex-row lg:items-center lg:gap-0">
                  <div
                    className="flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-medium"
                    style={{
                      background: `${K.cinnabar}14`,
                      color:      K.cinnabar,
                      fontFamily: "monospace",
                    }}
                  >
                    {step.n}
                  </div>
                  {i < STEPS.length - 1 && (
                    <>
                      {/* Vertical thread (mobile) */}
                      <div
                        className="mt-2 w-px flex-1 lg:hidden"
                        style={{ background: `${K.cinnabar}28`, minHeight: "2rem" }}
                      />
                      {/* Horizontal thread (desktop) */}
                      <div
                        className="hidden flex-1 lg:block"
                        style={{ height: "1px", background: `${K.cinnabar}28`, margin: "0 1rem" }}
                      />
                    </>
                  )}
                </div>

                {/* Text */}
                <div className="pb-12 lg:pb-0 lg:pt-5">
                  <h3
                    className="mb-2.5 font-display text-xl font-medium"
                    style={{ color: K.ink }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm leading-[1.75]" style={{ color: K.inkMuted }}>
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ────────────────────────────────────────────────────── */}
      <section
        id="pricing"
        className="px-6 py-20 sm:px-10 lg:px-16"
        style={{ background: K.parchment }}
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <p
              className="mb-3 text-xs font-medium uppercase tracking-[0.22em]"
              style={{ color: K.cinnabar }}
            >
              Commission
            </p>
            <h2
              className="font-display text-4xl font-light sm:text-5xl"
              style={{ color: K.ink }}
            >
              Your Knot.
            </h2>
            <p className="mt-3 max-w-[52ch] text-sm leading-[1.75]" style={{ color: K.inkMuted }}>
              A Heritage Knot costs less than a photobooth rental. Less than a floral
              centrepiece. Less than a wedding cake cutting fee.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* Atelier Preview */}
            <div
              className="flex flex-col rounded-2xl p-6"
              style={{ background: K.linen, border: `1px solid ${K.vellum}` }}
            >
              <p
                className="mb-1 text-xs uppercase tracking-widest"
                style={{ color: K.inkMuted }}
              >
                {TIERS[0].name}
              </p>
              <p
                className="font-display text-3xl font-light italic"
                style={{ color: K.inkMuted }}
              >
                Free
              </p>
              <p
                className="mt-2 mb-7 font-display text-sm italic"
                style={{ color: K.inkMuted }}
              >
                {TIERS[0].sublabel}
              </p>
              <ul className="mb-8 flex-1 space-y-2.5">
                {TIERS[0].features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm" style={{ color: K.inkMuted }}>
                    <span style={{ color: K.stone }}>—</span>{f}
                  </li>
                ))}
              </ul>
              <Link
                href="/login"
                className="block rounded-full py-2.5 text-center text-sm font-medium transition-opacity hover:opacity-75"
                style={{ background: K.vellum, color: K.ink }}
              >
                {TIERS[0].cta}
              </Link>
            </div>

            {/* Boutique */}
            <div
              className="flex flex-col rounded-2xl p-6"
              style={{ background: K.linen, border: `1px solid ${K.vellum}` }}
            >
              <p
                className="mb-1 text-xs uppercase tracking-widest"
                style={{ color: K.inkMuted }}
              >
                {TIERS[1].name}
              </p>
              <p
                className="font-display text-3xl font-light"
                style={{ color: K.ink }}
              >
                {TIERS[1].price}
              </p>
              <p
                className="mt-2 mb-7 font-display text-sm italic"
                style={{ color: K.inkMuted }}
              >
                {TIERS[1].sublabel}
              </p>
              <ul className="mb-8 flex-1 space-y-2.5">
                {TIERS[1].features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm" style={{ color: K.inkMuted }}>
                    <span style={{ color: K.cinnabar }}>—</span>{f}
                  </li>
                ))}
              </ul>
              <Link
                href="/login"
                className="block rounded-full py-2.5 text-center text-sm font-medium transition-opacity hover:opacity-75"
                style={{ background: K.vellum, color: K.ink }}
              >
                {TIERS[1].cta}
              </Link>
            </div>

            {/* Heritage — anchor tier */}
            <div
              className="relative flex flex-col rounded-2xl p-6"
              style={{ background: K.ink }}
            >
              {/* "Most chosen" pill */}
              <div
                className="absolute -top-3.5 left-6 rounded-full px-3.5 py-0.5 text-xs font-medium"
                style={{ background: K.gold, color: K.ink }}
              >
                Most chosen
              </div>

              <p
                className="mb-1 text-xs uppercase tracking-widest"
                style={{ color: K.stone }}
              >
                {TIERS[2].name}
              </p>
              <p
                className="font-display text-3xl font-light"
                style={{ color: K.linen }}
              >
                {TIERS[2].price}
              </p>
              <p
                className="mt-2 mb-7 font-display text-sm italic"
                style={{ color: K.stone }}
              >
                {TIERS[2].sublabel}
              </p>
              <ul className="mb-8 flex-1 space-y-2.5">
                {TIERS[2].features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm" style={{ color: K.vellum }}>
                    <span style={{ color: K.gold }}>—</span>{f}
                  </li>
                ))}
              </ul>
              <Link
                href="/login"
                className="block rounded-full py-2.5 text-center text-sm font-medium transition-opacity hover:opacity-85"
                style={{ background: K.cinnabar, color: "#fff" }}
              >
                {TIERS[2].cta}
              </Link>
            </div>
          </div>

          <p className="mt-5 text-xs" style={{ color: `${K.inkMuted}80` }}>
            All prices in SGD. Upgrade at any time without losing settings or photos.
          </p>
        </div>
      </section>

      {/* ── Manifesto ──────────────────────────────────────────────────── */}
      <section className="px-6 py-28 text-center sm:px-10 lg:px-16">
        <div className="mx-auto max-w-2xl">
          {/* Red Thread descending */}
          <div
            className="mx-auto mb-10 w-px"
            style={{
              height:     "64px",
              background: `linear-gradient(to bottom, transparent, ${K.cinnabar})`,
            }}
          />

          <p
            className="mb-6 text-xs font-medium uppercase tracking-[0.22em]"
            style={{ color: K.cinnabar }}
          >
            The one thing
          </p>

          <blockquote
            className="font-display text-2xl font-light italic leading-[1.55] sm:text-3xl"
            style={{ color: K.ink }}
          >
            "Knotory is not a photo-sharing app with a wedding skin. It is a
            memory-making ritual that uses technology as its medium."
          </blockquote>

          {/* Red Thread ascending */}
          <div
            className="mx-auto mt-10 w-px"
            style={{
              height:     "64px",
              background: `linear-gradient(to bottom, ${K.cinnabar}, transparent)`,
            }}
          />

          <div className="mt-10">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-medium transition-opacity hover:opacity-85"
              style={{ background: K.cinnabar, color: "#fff" }}
            >
              Begin your story
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer
        className="flex flex-col items-center justify-between gap-3 px-6 py-8 sm:flex-row sm:px-10 lg:px-16"
        style={{ borderTop: `1px solid ${K.vellum}` }}
      >
        <span
          className="font-display text-sm italic"
          style={{ color: K.inkMuted }}
        >
          Knotory
        </span>
        <p className="text-xs" style={{ color: `${K.inkMuted}80` }}>
          © 2026 · Made in Singapore · One wedding, one film.
        </p>
      </footer>
    </main>
  )
}
