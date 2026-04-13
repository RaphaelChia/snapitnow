# Knotory — Film System
### The Boutique Catalog

---

## Two different things — keep them separate

**UI palette** (design tokens in `globals.css` and the playbook): Linen, Parchment, Vellum, Stone, Dusty Sky, Mist Sage, Warm Marble, Gold, Cinnabar. These are interface colors — backgrounds, surfaces, borders, accents. They never touch a guest's photo.

**Photo film stocks** (this document): Cinnabar Noir, Sakura Silk, Hanji White, Kundan Gold, Silver Halide, Amber Halation. These are image processing filters applied to every photo a guest takes. They are the visual soul of the wedding's Tapestry. They have nothing to do with what color the UI is painted in.

The names sometimes overlap in feeling (both palettes lean warm and editorial) but they are completely independent systems. A Creator who chooses Hanji White as their film will still see the Knotory Linen interface. The film stock affects only the photo output.

---

## Core Rule

One wedding. One film. No switching.

Guests do not choose. The Creator commissions a single stock during setup. Every photo taken by every guest is processed through that stock. The Tapestry has one visual soul. That cohesion is the product.

Never call these filters. Never call them presets. They are **films**.

> *"Load your film"* — not *"Choose a filter"*

---

## The Full Catalog — 6 Stocks

All six stocks are part of the Knotory Boutique Catalog. Build order is recommended below — not all six need to ship on day one — but all six are the designed set. Do not expand beyond these six without a strong case. Six is the right number: enough range to serve every wedding aesthetic; few enough that the couple chooses without deliberating.

---

### 01 — Hanji White
**The architectural default.**

> *"Clean. Luminous. Considered."*

**Cultural reference:** A contemporary art gallery in Seoul. Afternoon light through a paper screen. The aesthetic of a Muji product shot from 2019.

**Visual character:** High exposure, cool-toned, minimal saturation, clean contrast. Skin tones render with a quiet, even quality — no warmth bias, no cool harshness. The most universally flattering stock across different complexions and lighting conditions. The most architecturally precise.

**Where it works:** Venues with controlled white or neutral lighting — hotel ballrooms with cool LED, outdoor ceremonies in bright afternoon light, minimalist garden settings. Requires the most light to perform correctly; will blow highlights in very dark environments without the exposure dial.

**When a couple cannot decide, this is the film they receive.** Not because it is safe — because it is the truest expression of the Knotory Zen Knot direction: architectural, calm, modern.

**Client-side CSS (Viewfinder preview):**
```css
filter: brightness(1.12) saturate(0.60) contrast(0.93) hue-rotate(-3deg);
```

**Color overlay:** `rgba(200, 215, 225, 0.10)` — blend mode: `screen`

**Grain:** Very fine, intensity 10%, texture: `grain/hanji.png`

**Haptic profile:** `light`

**JSON config:**
```json
{
  "id": "hanji_white",
  "name": "Hanji White",
  "tagline": "Clean. Luminous. Considered.",
  "cultural_ref": "Modern Seoul / Art Gallery / Zen Matte",
  "css_filters": {
    "brightness": 1.12,
    "saturate": 0.60,
    "contrast": 0.93,
    "hue_rotate": "-3deg",
    "sepia": 0.0
  },
  "color_overlay": {
    "hex": "#C8D8E4",
    "opacity": 0.10,
    "blend_mode": "screen"
  },
  "grain": {
    "intensity": 0.10,
    "size": "fine",
    "texture_url": "/textures/grain/hanji.png"
  },
  "border_type": "torn_paper",
  "haptic_profile": "light",
  "ui": {
    "swatch_preview_hex": "#D8E4EC",
    "is_default": true,
    "build_order": 1
  }
}
```

---

### 02 — Sakura Silk
**For the romantic minimalist.**

> *"Soft. Airy. Desaturated."*

**Cultural reference:** Cherry blossoms in Kyoto at peak season. The washed-out quality of Japanese film photography from the early 2000s. A bridal editorial shot on Kodak Portra 160.

**Visual character:** Pale pink-cream cast, significantly desaturated, lifted shadows that never go fully black, very low contrast. Everything softens. Harsh light becomes diffuse. The effect reads as gentle and slightly dreamlike — not pink in a saturated sense but in a bleached, airy one. Works at any brightness level because the lifted shadows absorb underexposure gracefully.

**Where it works:** Everywhere, but especially: outdoor ceremonies with floral arches, light-filled indoor venues, receptions with white or blush table settings. The only stock that makes artificial florals look better than they are.

**Client-side CSS (Viewfinder preview):**
```css
filter: brightness(1.10) saturate(0.65) contrast(0.88) hue-rotate(340deg);
```

**Color overlay:** `rgba(232, 185, 190, 0.13)` — blend mode: `screen`

**Grain:** Fine, intensity 12%, texture: `grain/sakura.png`

**Haptic profile:** `light`

**JSON config:**
```json
{
  "id": "sakura_silk",
  "name": "Sakura Silk",
  "tagline": "Soft. Airy. Desaturated.",
  "cultural_ref": "Spring in Kyoto / Romantic Minimalist",
  "css_filters": {
    "brightness": 1.10,
    "saturate": 0.65,
    "contrast": 0.88,
    "hue_rotate": "340deg",
    "sepia": 0.0
  },
  "color_overlay": {
    "hex": "#E8B9BE",
    "opacity": 0.13,
    "blend_mode": "screen"
  },
  "grain": {
    "intensity": 0.12,
    "size": "fine",
    "texture_url": "/textures/grain/sakura.png"
  },
  "border_type": "torn_paper",
  "haptic_profile": "light",
  "ui": {
    "swatch_preview_hex": "#E8C8CC",
    "is_default": false,
    "build_order": 2
  }
}
```

---

### 03 — Amber Halation
**Warm. Hazy. Nostalgic.**

> *"Golden. Glowing. Timeless."*

**Cultural reference:** Kodak Gold 200 shot in 1974. Late afternoon sun through a car window. A photograph from your parents' wedding that you only recently noticed is actually beautiful.

**Visual character:** Warm amber-orange cast, slightly faded blacks, soft highlight glow that bleeds around practical light sources (the halation effect — a gentle bloom at the edge of candles, fairy lights, and window light). The warmest stock in the catalog. Skin tones render with richness; white dresses pick up a gentle ivory tone rather than clinical white. The most shareable stock on social media — it photographs beautifully as a screenshot.

**Where it works:** Evening receptions with warm ambient lighting, candlelit dinners, outdoor golden-hour ceremonies, any venue with practical light sources (candles, fairy lights, Edison bulbs). Less suited to cool LED environments where it can push toward orange.

**Halation implementation note:** The halation effect is a soft radial glow around bright pixels, applied server-side. On client preview, it is approximated via the `sepia` + `hue-rotate` combination. The server render applies a second pass: identify bright pixels above a luminance threshold, generate a Gaussian blur of those pixels at 40% opacity, composite it over the image using `screen` blend. This is the distinguishing visual signature of this stock and should be rendered correctly on the server even if the client preview is approximate.

**Client-side CSS (Viewfinder preview):**
```css
filter: brightness(1.05) saturate(0.92) contrast(0.95) sepia(0.18) hue-rotate(8deg);
```

**Color overlay:** `rgba(200, 148, 60, 0.12)` — blend mode: `screen`

**Grain:** Medium, intensity 25%, texture: `grain/amber.png`

**Haptic profile:** `light`

**JSON config:**
```json
{
  "id": "amber_halation",
  "name": "Amber Halation",
  "tagline": "Golden. Glowing. Timeless.",
  "cultural_ref": "Golden Hour / Retro Film / Kodak 1974",
  "css_filters": {
    "brightness": 1.05,
    "saturate": 0.92,
    "contrast": 0.95,
    "hue_rotate": "8deg",
    "sepia": 0.18
  },
  "color_overlay": {
    "hex": "#C89438",
    "opacity": 0.12,
    "blend_mode": "screen"
  },
  "grain": {
    "intensity": 0.25,
    "size": "medium",
    "texture_url": "/textures/grain/amber.png"
  },
  "border_type": "torn_paper",
  "haptic_profile": "light",
  "server_fx": {
    "halation": {
      "enabled": true,
      "luminance_threshold": 0.82,
      "blur_radius": 18,
      "opacity": 0.40,
      "blend_mode": "screen"
    }
  },
  "ui": {
    "swatch_preview_hex": "#D49248",
    "is_default": false,
    "build_order": 3
  }
}
```

---

### 04 — Silver Halide
**No colour. No compromise.**

> *"The film that removes everything but the moment."*

**Cultural reference:** Ilford HP5 pushed to 1600. A Henri Cartier-Bresson contact sheet. Photographs of a wedding that you know were taken in 1963 even without the context.

**Visual character:** Fine-grain black and white with high tonal latitude — rich blacks, open whites, detailed midtones that hold information in both directions. Not a desaturated Instagram filter. Not a sepia with the colour stripped out. Actual monochrome, where the grain is part of the image and the tonal range is the composition. Works in all lighting conditions because the absence of colour removes the ability to get colour wrong.

**Where it works:** Everywhere. The universally safe choice for couples who want cohesion without aesthetic risk. Also the right stock for couples whose wedding has strong graphic design — black and white amplifies geometric florals, architectural venues, and tailored suits.

**Note on the experience:** In Instant mode, seeing a B&W photo develop from fog is particularly striking — the lack of colour makes the fog-clear animation more dramatic. Worth mentioning to Creators who choose this stock.

**Client-side CSS (Viewfinder preview):**
```css
filter: saturate(0) brightness(1.03) contrast(1.12);
```

**Color overlay:** None — monochrome requires no colour composite

**Grain:** Fine-medium, intensity 24%, texture: `grain/silver-halide.png`

**Haptic profile:** `medium`

**JSON config:**
```json
{
  "id": "silver_halide",
  "name": "Silver Halide",
  "tagline": "The film that removes everything but the moment.",
  "cultural_ref": "Heritage Mono / Classic Film Noir",
  "css_filters": {
    "brightness": 1.03,
    "saturate": 0.0,
    "contrast": 1.12,
    "hue_rotate": "0deg",
    "sepia": 0.0
  },
  "color_overlay": null,
  "grain": {
    "intensity": 0.24,
    "size": "fine_medium",
    "texture_url": "/textures/grain/silver-halide.png"
  },
  "border_type": "torn_paper",
  "haptic_profile": "medium",
  "ui": {
    "swatch_preview_hex": "#888080",
    "is_default": false,
    "build_order": 4
  }
}
```

---

### 05 — Cinnabar Noir
**Deep. Dramatic. Alive.**

> *"For couples who want their wedding to feel like a film."*

**Cultural reference:** Wong Kar-wai's *In the Mood for Love*. Red walls, green cheongsams, handheld blur. A photograph that looks like it was shot on an assignment rather than at a celebration.

**Visual character:** Crushed blacks, elevated contrast, boosted red channel — reds, burgundies, and deep oranges saturate while everything else quiets. Grain is heavy and intentional, giving the image physical texture. Not a gentle stock. It imposes a mood rather than recording one. Guests who use it without thinking will get a beautiful result; guests who use it consciously will get something extraordinary.

**Where it works:** Evening receptions, particularly venues with warm tungsten or candlelight. Strong against: red floral arrangements, deep-coloured bridal attire, dark wooden or heritage interiors. Poor against: outdoor daylight with soft ambient light, pale or white interiors where the crushed blacks create mud rather than depth.

**This is the niche stock.** It will not suit 80% of couples. The 20% it suits will love it unconditionally. Present it last in the Boutique Catalog so it is discovered rather than defaulted to.

**Client-side CSS (Viewfinder preview):**
```css
filter: brightness(0.87) contrast(1.32) saturate(1.12) hue-rotate(-8deg);
```

**Color overlay:** `rgba(140, 20, 15, 0.14)` — blend mode: `color-burn`

**Grain:** Heavy, intensity 35%, texture: `grain/cinnabar-noir.png`

**Haptic profile:** `heavy`

**JSON config:**
```json
{
  "id": "cinnabar_noir",
  "name": "Cinnabar Noir",
  "tagline": "For couples who want their wedding to feel like a film.",
  "cultural_ref": "Wong Kar-wai / In the Mood for Love",
  "css_filters": {
    "brightness": 0.87,
    "saturate": 1.12,
    "contrast": 1.32,
    "hue_rotate": "-8deg",
    "sepia": 0.0
  },
  "color_overlay": {
    "hex": "#8C140F",
    "opacity": 0.14,
    "blend_mode": "color-burn"
  },
  "grain": {
    "intensity": 0.35,
    "size": "heavy",
    "texture_url": "/textures/grain/cinnabar-noir.png"
  },
  "border_type": "torn_paper",
  "haptic_profile": "heavy",
  "ui": {
    "swatch_preview_hex": "#4A1520",
    "is_default": false,
    "build_order": 5
  }
}
```

---

### 06 — Kundan Gold
**Rich. Saturated. Opulent.**

> *"For weddings that are unapologetically grand."*

**Cultural reference:** The gilded interiors of a Rajput palace. Gold foil on a wedding invitation. The colour temperature of a Diwali night in Singapore's Little India.

**Visual character:** Warm, saturated golden-yellow highlights with deep blue-indigo shadow tones — a split-toned stock that creates richness through contrast of temperature rather than contrast of luminance. Jewel tones deepen; gold decorations shimmer; white fabric becomes ivory. The most culturally specific stock in the catalog — it is designed explicitly for weddings with opulent aesthetics, South Asian or otherwise.

**Where it works:** Grand hotel ballrooms, heritage venues with gold décor, any wedding with heavily saturated floral arrangements or jewel-toned attire. Particularly suited to celebrations where the visual language is abundance rather than restraint. It will look wrong at a minimalist garden wedding.

**Market note:** This stock is the primary unlock for South Asian wedding market expansion. A planner serving Tamil, Malay, or Sindhi weddings in Singapore will find this stock irreplaceable. When pitching to planners who operate in that market, lead with Kundan Gold.

**Client-side CSS (Viewfinder preview):**
```css
filter: brightness(0.97) saturate(1.32) contrast(1.08) hue-rotate(12deg);
```

**Color overlay (split-tone, dual pass):**
- Highlights: `rgba(200, 150, 40, 0.12)` — blend mode: `screen`
- Shadows: `rgba(30, 50, 90, 0.10)` — blend mode: `multiply`

*The split-tone is approximated in CSS preview using a single warm overlay. The server-side render applies the dual-pass split properly.*

**Grain:** Medium, intensity 20%, texture: `grain/kundan.png`

**Haptic profile:** `medium`

**JSON config:**
```json
{
  "id": "kundan_gold",
  "name": "Kundan Gold",
  "tagline": "For weddings that are unapologetically grand.",
  "cultural_ref": "Opulent Gilded Heritage / Indian Royal",
  "css_filters": {
    "brightness": 0.97,
    "saturate": 1.32,
    "contrast": 1.08,
    "hue_rotate": "12deg",
    "sepia": 0.0
  },
  "color_overlay": {
    "hex": "#C89628",
    "opacity": 0.12,
    "blend_mode": "screen"
  },
  "shadow_overlay": {
    "hex": "#1E3260",
    "opacity": 0.10,
    "blend_mode": "multiply"
  },
  "grain": {
    "intensity": 0.20,
    "size": "medium",
    "texture_url": "/textures/grain/kundan.png"
  },
  "border_type": "torn_paper",
  "haptic_profile": "medium",
  "ui": {
    "swatch_preview_hex": "#C8A030",
    "is_default": false,
    "build_order": 6
  }
}
```

---

## Build Order

All 6 stocks are the full Boutique Catalog. Build them in the following order based on technical complexity and market coverage:

| Order | Stock | Why first |
|---|---|---|
| 1 | Hanji White | Architecturally simplest (single-pass, no split-tone, no halation). Universal. Default. |
| 2 | Sakura Silk | Technically simple (desaturate + pink overlay). Widest appeal for Singapore market. |
| 3 | Amber Halation | Requires halation server-side pass — build the halation pipeline here, reuse for other stocks. |
| 4 | Silver Halide | Pure desaturation + grain. Technically the easiest. Delayed to 4th only because B&W requires strong sample images to sell in the Boutique Catalog. |
| 5 | Cinnabar Noir | Heavy grain + color-burn overlay requires testing against diverse skin tones. Niche stock — doesn't need to be first. |
| 6 | Kundan Gold | Requires the dual-pass split-tone server render. Most technically involved. Specific market segment — build when you have planners in that market. |

**Minimum viable catalog at launch: Hanji White + Sakura Silk + Amber Halation.** Three stocks covers the majority of Singapore wedding aesthetics — architectural/modern, romantic/floral, warm/nostalgic. Silver Halide, Cinnabar Noir, and Kundan Gold expand the range post-launch.

---

## Technical Architecture

Every stock is a row in the `film_stocks` table. Processing happens in two distinct phases:

**Phase 1 — Client preview (Viewfinder):** CSS `filter` chain applied in real time to the `<canvas>` camera feed. This is a directional approximation — it does not need to be perfect. Performance is the constraint: keep the filter chain to ≤ 5 operations. Split-tone and halation effects are approximated with single-overlay shortcuts. The guest sees roughly the right feel; the final render is the canonical output.

**Phase 2 — Server render (Darkroom):** Python applies the full-quality composite — LUT values, grain texture at native photo resolution, dual-pass split-tone where specified, halation pass where specified. The output is a JPEG at the event's configured resolution. This is the image that appears in the Tapestry and is available for download.

**The preview/render gap:** The client preview and server render should match closely enough that the guest is not surprised by the difference. Amber Halation's halation effect is the largest visual gap — the preview omits it, the render includes it. This is acceptable because the effect is additive (the render looks *more* beautiful than the preview) rather than corrective.

**Full schema:**
```json
{
  "id": "string",
  "name": "string",
  "tagline": "string",
  "cultural_ref": "string",
  "css_filters": {
    "brightness": "float",
    "saturate": "float",
    "contrast": "float",
    "hue_rotate": "string (deg)",
    "sepia": "float"
  },
  "color_overlay": {
    "hex": "string",
    "opacity": "float (0–1)",
    "blend_mode": "string"
  } | null,
  "shadow_overlay": {
    "hex": "string",
    "opacity": "float (0–1)",
    "blend_mode": "string"
  } | null,
  "server_fx": {
    "halation": {
      "enabled": "boolean",
      "luminance_threshold": "float (0–1)",
      "blur_radius": "int (px)",
      "opacity": "float (0–1)",
      "blend_mode": "string"
    }
  } | null,
  "grain": {
    "intensity": "float (0–1)",
    "size": "fine | fine_medium | medium | heavy",
    "texture_url": "string"
  },
  "border_type": "torn_paper | clean | none",
  "haptic_profile": "light | medium | heavy",
  "ui": {
    "swatch_preview_hex": "string (the output tone preview — not a UI color)",
    "is_default": "boolean",
    "build_order": "int"
  }
}
```

---

## UX Rules for the Boutique Catalog

The Creator sees the Boutique Catalog during onboarding Step 2. Each stock is presented as a card in a single-column scroll (or a two-column grid on tablet). The card shows:

- Stock name in Cormorant Garamond italic
- Cultural reference line in system sans, small, Stone tone (e.g. *"Golden Hour / Retro Film / Kodak 1974"*)
- Two sample images with the filter applied: one outdoor/ceremony shot, one indoor/reception shot
- `swatch_preview_hex` as a full-width 8px strip at the bottom of the image area — this represents the output tone, not a UI color

Tapping the card expands it to a full-screen preview with three to four sample images. A second tap selects it. The Emulator updates instantly.

Selected state: thin Gold border, small Gold checkmark upper right.

Present the stocks in this order: Hanji White, Sakura Silk, Amber Halation, Silver Halide, Cinnabar Noir, Kundan Gold. Hanji White is first because it is the default; Cinnabar Noir and Kundan Gold are last because they are niche and should be discovered, not defaulted to.

Copy above the catalog: *"Commission your film. One stock. Every shot."*

Emulator caption on selection: *"[Film Name] — loaded."*

---

*Last updated: April 2026. Full catalog: Hanji White (default), Sakura Silk, Amber Halation, Silver Halide, Cinnabar Noir, Kundan Gold. Build order: 1 → 6. Minimum MVP catalog: Hanji White + Sakura Silk + Amber Halation.*
