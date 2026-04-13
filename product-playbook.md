This is going to be long — intentionally. Treat this as your founding document.

---

# Knotory — Brand Strategy & Product Design
### End-to-End Playbook

---

## 01 — The Idea, Sharpened

Most wedding tech is logistics software wearing a floral dress. RSVPs, seating charts, vendor coordination. Functional. Forgettable. Knotory is none of that.

Knotory is a memory-making instrument. A boutique digital disposable camera service where the couple — the Creators — commission a single cinematic film stock for their guests to shoot on. The photos don't appear instantly. They develop. The gallery isn't a feed. It's a tapestry. The QR code on the table isn't a link. It's an invitation to participate in something being made.

The product sits at the intersection of three things that have never been designed together for weddings: the emotional weight of analog film photography, the personalization depth of a professional creative tool, and the social intimacy of a shared live gallery. That intersection is the product. Everything — every screen, every word, every transition — serves that intersection.

Knotory is not competing with photo-sharing apps. It is competing with photobooths, table entertainment vendors, and guest experience add-ons. That reframing changes everything — pricing, positioning, and the conversations you have with planners and photographers.

---

## 02 — Brand Positioning

**The one-line positioning:** Knotory is the world's first curated wedding film house — where every guest becomes a photographer, and every photograph becomes part of a living memory.

**Who it's for:** Couples aged 25–38 who are aesthetically aware, willing to pay for beauty, and exhausted by generic wedding vendor experiences. They follow editorial accounts, they know what Vsco filters are named, they've probably described their wedding aesthetic using at least one word from art history. In Singapore specifically, they skew cosmopolitan, bilingual, and increasingly interested in products that feel culturally considered rather than Western-imported.

**Who it's not for:** Couples who want the cheapest option. Couples who need everything explained. Couples who measure value in feature count rather than experience quality. Knotory is not trying to win on price or comprehensiveness — it wins on feeling.

**The competitive position:** There is no direct competitor doing this at this quality level in Southeast Asia. The closest analogues are Wishi (fashion), Curated (outdoor gear), and Frame.io (creative collaboration) — none of which are wedding products. That's the gap. Own it before someone else does.

---

## 03 — Brand Identity

**The name.** Knotory derives from "knot" — the tying of a knot, the wedding ceremony gesture — and "story." But it also sounds like "notary," which carries the weight of officiating, of making something legally and emotionally real. The name does three things at once without explaining itself. That's the test of a good brand name.

**Brand personality.** If Knotory were a person, they would be a female gallerist in her early 30s who grew up between Kyoto and Paris. She speaks quietly but with precision. She has very strong opinions about paper stock. She does not use the word "bespoke." She finds Instagram exhausting but uses it anyway. She cries at weddings but would never admit it.

**Brand voice principles.** Knotory speaks in short, confident sentences. It uses the language of film and photography — developing, exposing, framing, loading — not the language of apps — uploading, syncing, downloading. It never uses the word "seamless." It uses italic emphasis sparingly, only when a word deserves to be held. It treats the couple as artists commissioning a work, not customers purchasing a service.

**Voice examples:**
- Instead of "Upload your photos" → *"Your memories are developing."*
- Instead of "Choose a theme" → *"Load your film."*
- Instead of "Share with guests" → *"Commission your roll."*
- Instead of "Processing..." → *"The darkroom is working."*
- Instead of "Payment successful" → *"Your Knot is live."*
- Instead of "Photo saved" → *"Added to your story."*
- Instead of "What's your name?" → *"How should your thread be signed in the Tapestry?"*
- Instead of "Refer a friend" → *"Pass the thread."*

**Authentication model.** Creators log in with email/password or Google/Apple OAuth — they are building something they will return to, and signup friction kills acquisition. Guests have no account and no login. They are participants, not users. The product does not need guest conversion. What it needs is guest-to-Creator conversion — guests who experience a beautiful Knot and want to commission one for their own future wedding. That pipeline is handled through the referral code mechanic, not through account creation.

---

## 04 — Visual Identity

**The palette philosophy.** Light is the default register — Knotory is a wedding product, and weddings are ceremonies of light. But light is not the only register. Darkness is used when the environment demands it — not as a theme toggle, but as a contextual truth. The Viewfinder is dark because cameras live in dark spaces. The Darkroom glows dimly because development requires it. The gallery and all editorial surfaces remain luminous. This is not dark mode. It is contextual honesty.

The palette has three layers. The base layer is warm neutrals — Linen (#FDFBF7), Parchment (#F4F0E8), Vellum (#E8E2D8), Stone (#D6CEBF) — these are all surfaces, backgrounds, cards. The secondary layer is the moodboard tones — Dusty Sky (#A8BEC8), Mist Sage (#B8C8C0), Warm Marble (#D4C8B8) — these are film stock themes, accent surfaces, illustrative moments. The accent layer is minimal and deliberate: Gold (#C9A84C) for premium signals, and a single touch of Cinnabar (#C0392B) reserved exclusively for the shutter button and primary CTAs. One red dot on cream. That's the whole brand tension in one UI element.

**The contextual surface map:**

| Screen | Surface | Why |
|---|---|---|
| Dashboard / Landing | Linen / Parchment (light) | Editorial, serene, considered |
| Viewfinder | Near-black, desaturated | Camera feed is the content |
| Darkroom | Warm dim — deep Vellum, soft shadow | Development is private, quiet |
| Tapestry / Gallery | Linen (light) | Photos deserve a clean stage |

**Typography.** Two typefaces only. Cormorant Garamond for everything display — headlines, couple names, film stock names, pull quotes, the Tapestry gallery headings. It is a typeface with historical weight and contemporary restraint; it feels like a book printed in the 1920s that someone is reading on a roof in 2026. System sans-serif (San Francisco on Apple, Roboto on Android) for all UI — labels, metadata, button copy, form fields. This split between editorial serif and functional sans is the typographic equivalent of the marble-and-living-skin tension in the moodboard. Ancient and present, simultaneously.

**Motion language — two speeds, not one.** The product has two distinct motion modes that must never bleed into each other.

*Emotional moments* move slowly. Onboarding, the Darkroom, the Tapestry reveal, the first time the couple sees their names in the Emulator. The developing animation doesn't flash — it clears, like fog lifting from a surface. Photo cards in the Tapestry don't pop in — they materialize. Page transitions are cross-dissolves, not slides. Urgency is the enemy here.

*Functional moments* move instantly. The shutter button. Navigation. The shot counter incrementing. Any confirmation the guest needs that their action registered. The rule is: **capture must feel fast; everything else can feel slow.** A guest at a ballroom reception does not have patience for poetry. They have patience for a beautiful gallery. They do not have patience for a beautiful camera.

**Texture language.** Torn paper edges on photo cards in the Tapestry gallery, implemented via CSS clip-path. Slight random rotation (±2°) on gallery photos, seeded by photo ID so it's consistent across refreshes. Film perforation strips used sparingly — only on the Viewfinder screen, only at the very top and bottom of the frame, in the same parchment tone as the background. Nothing is on a rigid grid. Everything feels assembled rather than generated.

---

## 05 — Product Architecture

Knotory is two products sharing one database. The Creator product is a web-responsive PWA — optimized for desktop and mobile, used primarily in the weeks before and after the wedding. The Guest product is a mobile-first PWA — optimized for a phone in one hand at a wedding reception, used for a single day.

The architectural decision that makes both products possible is the Creator Settings object. Every toggle the Creator makes — theme, reveal timing, shutter count, password, film stock — writes to a single event configuration that the Guest PWA reads on load and uses to reskin itself entirely. The live Emulator in the Creator dashboard renders the actual Guest component with those props injected, which is why it feels real rather than illustrative.

**The one-film constraint is architectural.** Each event has exactly one film stock. The Tapestry has a singular, cohesive visual identity because of it. This is not a limitation — it is the design. A photographer doesn't offer mid-shoot filter switching. Neither does Knotory.

---

## 06 — Creator Product — Screen by Screen

**The Welcome Screen.** Full-bleed editorial image — marble texture, soft natural light, couple silhouette if they've set it, otherwise a Knotory editorial default. The Red Thread (a thin Cinnabar line) enters from the top of the screen and stitches diagonally across the image to the single CTA. The CTA copy: *"Begin your story."* No other text on this screen except the Knotory wordmark, set in Cormorant Garamond light italic, upper left.

**Create Account.** A single-column form on Parchment. Name, email, password. The Red Thread continues from the previous screen, stitching vertically between the three input fields as the user tabs through them — an animation that acknowledges progress without a progress bar. No social login. The decision to exclude Google/Apple login is deliberate and brand-consistent: Knotory couples are commissioning something. They should feel the weight of beginning.

**OTP Verification.** Six input boxes arranged horizontally. The Red Thread wraps around all six as a continuous border, pulsing slowly while awaiting input. When the code is entered, the thread completes its loop and the screen dissolves forward. Copy: *"We've sent a thread to your inbox."*

**Onboarding — MVP Flow (4 decisions, then commit).** The full onboarding is compressed for MVP into four questions presented one per screen, each with the Emulator updating live on the right.

1. *Event Identity* — Couple names and wedding date. The Emulator shows the Guest landing screen update in real time as names are typed. This moment — seeing their names appear in a phone frame for the first time — is the first emotional peak of the product.
2. *Choose Your Film* — The Boutique Catalog: three films at launch (Mist Sage, Dusty Sky, Warm Marble), presented as cards in a single-column scroll. One selection only. Tapping a card expands to a full-screen preview of sample wedding images in that stock. The Emulator updates instantly. The Emulator caption reads *"[Film Name] — loaded."* The constraint is the point: *"Your wedding is captured on a single, cohesive film."* Full film specifications, technical config, and the v2 pipeline are documented in `filters.md`.
3. *Reveal Mode* — A clean two-option toggle: Instant or Delayed. If Delayed, a time picker for the reveal moment. No other decisions at this step.
4. *Shutter Count* — A slider, default 36. The length of a standard roll.

The post-MVP version adds shutter count granularity, password protection, guest permission levels, and venue name. These are configuration, not experience — they belong after the emotional arc of onboarding is established.

**Trial Preview and Payment.** After the four steps complete, the Emulator expands to near full-screen in a cinematic presentation moment. The couple's theme, names, and settings are all live. A watermark reads *"Preview — not yet live."* Below it: *"This is what your guests will see."* Then a single CTA: *"Launch your Knot."* Tapping it opens the tier selection — Atelier Preview, Boutique, Heritage — as a horizontal card scroll, then Stripe Checkout. After successful payment, the watermark dissolves. The QR code materializes. Copy: *"Your Knot is live."*

**Creator Studio Home.** A serene, wide-canvas dashboard. The couple's names as the page headline in Cormorant italic, large. Below it, three metric cards in a row: Shots taken, Guest reactions, Time until reveal. Below that, the active Knot displayed as a large card with the film stock preview, current settings summary, and a live shot count. The navigation is a minimal left sidebar on desktop — five items: Home, Knot Editor, Gallery, Print Kit, Settings. On mobile it collapses to a bottom bar.

**Master Gallery.** A professional grid of all developed photos, sortable by time, guest, film stock, or reaction count. Individual photos can be downloaded at full resolution.

**Print Kit Studio.** A one-screen generator. The event QR code displayed large, centered, with the couple's names below it in the chosen theme's typography. Below that, a preview of the table card layout — portrait orientation, wedding date, a short instruction line (*"Scan to join our story."*). Export formats: standard A5 PDF for print shops, 4×6 for tabletop frames, long-vertical for menu card stands. Designed to be printed without further editing.

**Loom Access — Planner and Photographer Collaboration.** A collaborator field in the Creator dashboard allows the couple to invite a planner or photographer by email. The collaborator receives a limited-access login: they can download the Print Kit, monitor the live shot count during the reception, and in a future version, moderate the gallery. They cannot change settings or access billing. The framing for planners: Knotory hands them a client deliverable they didn't have to build. The framing for photographers: their clients are already in photography mode, and the Tapestry is a complement to their own work, not a competitor. One converted planner is worth fifteen converted couples. One converted photographer is worth thirty.

**Settings.** Event Config covers everything time-sensitive: wedding date, reveal timing, shutter count, password. Guest Experience covers everything aesthetic: view mode, reaction types. Profile and Billing handles account details, current tier, and the upgrade path.

---

## 07 — Guest Product — Screen by Screen

**Dynamic Landing.** Entirely reskinned by the Creator's settings. The couple's names in Cormorant italic, large and centered. Their custom instruction copy below it. The film stock theme applied as the background color and typography treatment. A single CTA: *"Join the story."* No Knotory branding above the fold — this screen belongs to the couple, not the product. The CTA must be large, visible with no scrolling, and functional under poor ballroom lighting and degraded mobile signal. This is not a design nicety — it is a reception-environment requirement.

**Guest Entry — Name at the Door.** Guests scan the QR code at the venue entrance — at the reception table, on the invitation card, or on a printed standee. This is the natural moment of threshold, before the evening begins and before signal degrades inside a ballroom. The landing screen shows the couple's names and film aesthetic, then a single warm prompt: *"How should your thread be signed in the Tapestry?"* A single text input, no other fields, no account creation, no password. Tapping *"Enter the story"* proceeds immediately to the Viewfinder. This name is all Knotory ever asks for — it appears as a small caption on the guest's photos in the Tapestry, and it lets the couple see who shot what when they review the gallery after the wedding. If a guest skips the name field, they enter as *"A guest"* — their photos still appear, they just carry no thread.

**The Viewfinder.** The camera feed fills the screen against a near-black surface — dark because this is where photography happens, and cameras belong in low-light contexts. A thin Endless Knot viewfinder sits in the center — four corner brackets in Stone tone, a single Cinnabar dot in the middle. The shot counter sits in the upper right: *"14 · 36"* in system mono. The shutter button is a 56px circle in the lower center — Cinnabar fill, responds with a mechanical click animation, a brief white flash, and a short haptic burst via the Web Vibration API (`vibrate(10)`). The haptic is critical — PWA camera interfaces feel "floaty" without physical feedback, and guests will double-tap the shutter if they don't feel confirmation. One haptic burst prevents three wasted shots.

A thin vertical *light dial* sits on the right edge of the frame — a single draggable line in Deep Copper that adjusts exposure. No label. Sliding up brightens; sliding down dims. It exists because most Singapore hotel ballrooms (Fullerton, Capella, Marina Bay Sands) are notoriously dim, and guests need one degree of agency over the film without breaking the minimal surface.

After each shot, a *Developing Receipt* slides up from the bottom of the frame and dismisses automatically after two seconds: *"Shot 14 of 36 — safely in the darkroom."* Set in system sans, small, Stone tone on Parchment. It provides closure — guests know their photo was saved — without revealing anything prematurely. This eliminates the single largest source of guest anxiety in Delayed mode.

A small *"View story →"* link in the lower left of the Viewfinder, appearing only after the first shot is taken. It leads to the Tapestry or Darkroom depending on reveal mode. It is small and secondary — the Viewfinder is for shooting — but its presence prevents guests from thinking the product is broken because they can't find their photos.

**The Darkroom.** State-dependent. In Delayed mode: a softly animated surface — a warm dim tone, deep Vellum — a photograph shape slowly clearing from fog, like a Polaroid developing in reverse. The couple's names. The reveal time. A countdown if within 24 hours. No scrolling, no interaction. Just waiting. In Instant mode: a brief three-second developing animation before the photo appears in the Tapestry.

**The Tapestry.** A living gallery that feels assembled rather than generated. Photos arrive as slightly rotated cards on a warm Linen surface, overlapping at the corners. New photos materialize rather than loading. The Cultural Reactions float below each photo — Jade Sun (a small sun shape in Gold) and Gold Coin (a circle in Gold) — with counts. Tapping a reaction adds yours with a satisfying expansion animation. No comments in the Tapestry view — reactions only. The intimacy of the moment is preserved.

---

## 07A — Offline and Connectivity Resilience

Weddings happen in hotel ballrooms, basement banquet halls, heritage shophouses, and rooftop gardens. Signal is unreliable. Knotory must work gracefully under all conditions — not by waiting for connectivity, but by assuming its absence and recovering silently when it returns.

**The architecture: local-first, sync-later.** The PWA is installed on the guest's phone via the standard "Add to Home Screen" prompt on first visit (or silently via a Service Worker install). The app shell — all UI, animations, camera logic — is cached by the Service Worker and works fully offline after first load. Photos are not uploaded immediately on capture. They are written to IndexedDB on the device the moment the shutter fires. The Developing Receipt shows instantly, regardless of connectivity, because it is responding to local storage — not a server acknowledgment. This is the correct architecture: **the shot is confirmed before the network is consulted.**

**The upload queue.** A background job queue in IndexedDB holds unsynced photos. When the device detects connectivity — even briefly — the Background Sync API triggers a worker that processes the queue in order, uploading each photo and marking it synced. The process is silent under normal conditions. If a photo fails to upload, it remains in the queue and retries on next connection without any action from the guest.

**What the guest sees.** Under normal connectivity: nothing unusual. The Developing Receipt says *"Shot 14 of 36 — safely in the darkroom."* Under degraded or no connectivity: the Developing Receipt adds one line — *"No signal — queued for the darkroom."* — in the same quiet typography. Not alarming. Not broken-feeling. When connectivity is restored and the queue flushes, the Tapestry shows the queued photos materialising together. In Delayed mode, the guest never sees their own photos anyway — the queue flush is invisible to them.

**What the Creator sees.** The shot counter in Studio Home only increments when photos successfully reach the server. Under no-connectivity conditions, the counter may lag behind actual shots taken. This is acceptable and should be communicated in the UI as *"Shot count updates when guests are connected."* The Creator should not be alarmed by a counter that moves in batches.

**The shutter count constraint.** Shot limits are enforced locally. The counter in the guest's Viewfinder is seeded from the server on load and decremented locally on each capture. If the guest takes their last shot offline, the shutter disables locally. When the queue syncs and the server count aligns, no correction is needed. If there is a mismatch (rare edge case — guest took shots before the server registered earlier ones), the server count is authoritative and excess photos are moved to a "held" state, not deleted. The Creator is notified.

---

## 08 — The Emulator — Technical Design Decision

The Emulator is not a mockup or an iframe screenshot. It is the actual Guest PWA component — `<GuestApp />` — rendered inside a `<MobileFrame />` component in the Creator dashboard, receiving the Creator Settings object as props via React Context. When the Creator changes a theme, the Context updates, and the Guest component re-renders with the new props in under 100ms. This is the single most important engineering decision in the product because it is the primary moment of perceived value — the couple sees exactly what they are buying as they build it, not after.

The MobileFrame component renders a simplified phone outline at 390×844px (iPhone 14 proportions), scaled to fit the dashboard sidebar. The status bar is cosmetic. The bottom home indicator is cosmetic. Everything inside the frame is live React.

---

## 09 — Tier Strategy

Three tiers total. The number is correct for MVP and for the psychological architecture of the pricing. Do not add a fourth until you have a hero feature that genuinely earns it — a weak premium tier confuses users, reduces trust, and hurts conversion on the tiers that actually matter.

**Atelier Preview** is not marketed as a pricing tier. It is presented as *"Try the experience"* — a testing instrument. The framing matters: it signals that Knotory is serious enough to warrant experiencing before committing, which paradoxically elevates the paid tiers. Twenty moments, 24-hour expiry, watermarked. It exists to demonstrate, not to frustrate.

**Boutique — S$49** is the entry paid tier. *"A quiet collection of your closest moments."* Up to 200 moments, one curated film, Instant or Delayed reveal, full gallery, high-res downloads, gallery access for 90 days after the event. Serves micro-weddings, solemnizations, elopements, and garden parties — a growing segment in Singapore's urban wedding culture. S$49 positions Knotory above any app while remaining an easy impulse buy for a couple already spending thousands on a day.

**Heritage — S$99** is the primary revenue tier and the designed anchor. *"Your wedding, preserved as a complete film."* Up to 1000 moments, one curated film, Instant or Delayed reveal, full gallery, high-res downloads, Print Kit (QR table cards), gallery access for 12 months after the event. The S$50 gap from Boutique delivers enough additional value — the Print Kit alone justifies it, and 12 months of access versus 90 days is a meaningful difference for couples who want to revisit their Tapestry on anniversaries — that most couples who see both tiers choose Heritage without negotiating.

**The pricing psychology in one line:** Boutique makes Heritage feel generous; Heritage makes Boutique feel safe. The couple's eye moves right, and they do not regret it.

**Why S$99, not S$89.** The referral promo code mechanic (see Section 10) offers guests S$25 off their first tier. At S$89, a referred guest buys Heritage for S$64 — workable but thin. At S$99, they pay S$74 — healthy margin, and the S$25 discount feels proportionally more significant (25% off) rather than incidental. S$99 also sits just under the psychological S$100 threshold. The S$10 difference from S$89 is invisible to the couple comparing it to a photobooth rental; it is not invisible to unit economics.

**Pricing comparisons for marketing:** A Heritage Knot at S$99 is less than a photobooth rental. It is less than a floral centrepiece. It is less than a wedding cake cutting fee. The framing in all marketing must reference physical wedding experiences, not other apps. The moment Knotory is compared to a S$0 app, it loses. The moment it is compared to a S$300 photobooth, it wins easily.

**The upgrade path** must be frictionless. A couple who purchased Boutique and suddenly has 180 confirmed guests needs to upgrade without losing any settings, photos, or configuration. The upgrade prompt in Studio Home should appear automatically when shot activity approaches the tier limit.

**Future tier — when earned, not before.** A future Pro tier makes sense only when two features exist: an AI-assembled Heritage Reel (downloadable video of the highest-reacted photos), and extended gallery hosting beyond 12 months. Both extend the customer relationship past the wedding day, which creates the word-of-mouth moments during the honeymoon period. Build these when the product has retention data. Not before.

---

## 10 — Marketing Strategy

**Lead with the vendor channel, not the couple.** The first sale is not to a couple — it is to a photographer or a planner. In Singapore's wedding market, the photographer is the most trusted vendor. A recommendation from the photographer outweighs a Google search result every time. The planner handles vendor recommendations for dozens of weddings per year; a single converted planner is worth fifteen converted couples.

**The photographer pitch:** Knotory makes your clients' day more interesting without competing with your work. Guests are already in photography mode. The Tapestry is a complement to your portfolio, not a rival. Offer photographers a referral code with a revenue share and free Heritage access for their own personal use — they become advocates the moment they experience the product themselves.

**The planner pitch:** Knotory hands you a client deliverable you didn't have to build. The Print Kit PDF fits directly into your table card process. Loom Access lets you manage the gallery during the reception so the couple doesn't touch their phones. You look more thoughtful; they remember you for it.

**The fourth channel is the guest referral loop — the most underrated growth mechanic in the product.** Every guest at a Heritage wedding experiences Knotory firsthand. They hold a phone, shoot on a cinematic film stock, and watch a living gallery materialize on a table at a wedding they are emotionally invested in. That is a better product demo than any ad campaign. After the wedding, the Creator's thank-you message to guests (sent via the Knotory post-event flow) includes their couple-specific promo code — something like *AMANDAANDWEI25* — worth S$25 off any paid tier. The guest is not being sold to. They are being handed a thread by someone they trust, at a moment when they remember exactly how good the product felt.

The referral code is issued automatically in Studio Home after the event date passes. The Creator can share it however they choose — WhatsApp, a wedding website update, a physical thank-you card. Knotory does not send it directly to guests (no guest email addresses are collected). The couple controls the channel. This is deliberate: it preserves the warmth of the referral and keeps Knotory out of transactional-feeling post-event emails.

**The third channel is organic social,** and the product is designed to generate it. The Tapestry is inherently shareable — a couple who can show their friends a living gallery of guest photos, beautifully filtered, while the wedding is still happening, will share it. The film stock aesthetic screenshots beautifully. The goal is not to run social ads — it is to make the product worth screenshotting.

**The launch strategy.** A closed beta with 20 couples — curated specifically for aesthetic sensibility and social reach. Give them Heritage tier free in exchange for honest feedback and the right to feature their Tapestry (with permission) in marketing. These 20 weddings become the portfolio that sells the next 200. Do not launch publicly until you have five Tapestries you are genuinely proud to show a planner.

---

## 11 — What to Build First

In sequence, prioritized by what unlocks the next thing:

**Phase 1 — The Core Loop.** Guest entry (name at the door), camera, capture, and Tapestry. The Developing Receipt. The Darkroom. The offline queue. This is the entire product in miniature — it is what you show photographers in a demo, what generates word of mouth, and what makes the Creator product worth building. The haptic shutter, the light dial, and the offline resilience layer all belong here. Do not move to Phase 2 without a guest loop that works gracefully in a dim ballroom with no signal.

**Phase 2 — The Creator Setup.** The four-step onboarding, the Settings object, the Emulator. One film per event. This is the sales tool — show it to planners. The moment they see their client's names appear in that phone frame, they understand the product without a pitch.

**Phase 3 — Revenue and Physical Artifact.** Stripe integration and Print Kit with bespoke dimensions. Heritage tier goes live. The physical QR card is what makes the product feel like a vendor, not an app.

**Phase 4 — The Vendor Channel.** Loom Access for planners and photographers. Referral codes. The infrastructure that turns satisfied vendors into a distribution machine.

**Phase 5 — Retention and Post-Wedding.** Analytics dashboard, extended gallery hosting, and AI Heritage Reel when the product has earned the right to them. These are Pro-tier features that matter deeply to retention but contribute nothing to acquisition.

---

## 12 — The One Thing

If you could only hold one idea from this entire document, hold this:

Knotory is not a photo-sharing app with a wedding skin. It is a memory-making ritual that uses technology as its medium. Every decision — the delayed reveal, the film metaphor, the torn edges, the fog-clearing animation, the word "developing" instead of "uploading", the single film constraint, the Developing Receipt, the light dial — exists to make the technology feel like it is participating in something sacred rather than processing data.

That distinction is the product. That distinction is the brand. That distinction is what S$99 buys, and why people will pay it without negotiating.

---

*Last updated: April 2026. Integrates original playbook with pricing restructure (Heritage S$99), contextual darkness, UX friction audit, one-film constraint, offline resilience architecture, guest entry at the door, referral code mechanic, Loom Access, Creator OAuth, gallery access durations, and MVP build sequencing.*
