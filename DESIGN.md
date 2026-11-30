---
name: TripHub
description: A crew member's trip wallet where every trip, swap and booking is a ticket coupon on stock-white paper under a carrier-navy shell.
colors:
  navy: "#0D1B3D"
  navy-2: "#16264F"
  jet-red: "#D7262D"
  red-ink: "#B81E25"
  on-red: "#FFFFFF"
  carbon-purple: "#4B2E83"
  carbon-lilac: "#E9E2F6"
  stock-white: "#F2F2F0"
  coupon-white: "#FFFFFF"
  ink: "#0D1B3D"
  muted: "#4E5874"
  rule: "#C6CCDE"
  nav-ink: "#B9C2DC"
  nav-on: "#FF6B70"
  ok: "#17693F"
  ok-bg: "#E1F1E8"
  warn: "#7A4D00"
  warn-bg: "#FBEFD6"
  bad-bg: "#FBE4E4"
  night-navy: "#060E24"
  night-ground: "#0A1430"
  night-coupon: "#13234A"
  night-field: "#0E1B3B"
  night-ink: "#E4E8F3"
  night-muted: "#A4AECB"
  night-rule: "#2C3D6C"
  night-rule-strong: "#8E9AC0"
  night-figure: "#CDBDF3"
  night-carbon: "#251C47"
  night-carbon-ink: "#D9CCF7"
  night-red-ink: "#FF8085"
  night-on-red: "#FFF3F3"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "0.01em"
    fontVariation: "font-stretch 70%, uppercase"
  code:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.02em"
    fontVariation: "font-stretch 70%"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    fontFeature: "tabular-nums"
  label:
    fontFamily: "Archivo Narrow, Archivo, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    letterSpacing: "0.12em"
  figure:
    fontFamily: "Archivo Narrow, Archivo, system-ui, sans-serif"
    fontWeight: 600
    letterSpacing: "0.03em"
rounded:
  base: "4px"
  stamp: "3px"
spacing:
  coupon-pad-y: "9px"
  coupon-pad-x: "14px"
  gutter: "16px"
  tap: "44px"
components:
  coupon:
    backgroundColor: "{colors.coupon-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
  coupon-head:
    typography: "{typography.label}"
    padding: "9px 14px"
  coupon-carbon:
    backgroundColor: "{colors.carbon-lilac}"
    textColor: "{colors.carbon-purple}"
    rounded: "{rounded.base}"
  button-primary:
    backgroundColor: "{colors.jet-red}"
    textColor: "{colors.on-red}"
    rounded: "{rounded.base}"
    height: "44px"
    padding: "0 18px"
  button-outline:
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    height: "44px"
    padding: "0 18px"
  shell:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.stock-white}"
  appnav:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.nav-ink}"
    height: "56px"
  appnav-active:
    textColor: "{colors.nav-on}"
  flag-chip:
    backgroundColor: "{colors.jet-red}"
    textColor: "{colors.on-red}"
    rounded: "{rounded.stamp}"
    padding: "3px 8px"
---

# Design System: TripHub

## Overview

**Creative North Star: "The Ticket Wallet"**

Every trip is a ticket coupon. Legs, swaps and bookings are coupons in one wallet; they tear off along a perforation, or get stamped VOID when cancelled instead of vanishing. The page is stock-white paper, the shell and bottom bar are carrier navy, and the only loud ink is jet red (action, VOID) and carbon-copy purple (every figure a human reads off the ticket).

The suite is a utility for crew members on a phone at 390px, often at night. Density is moderate, rules are hairline, corners are 4px, and nothing is soft: no gradients, no glass, no emoji. Home, Swap and FlightScan share one component set from `theme.css` and read as pages of the same wallet.

**Key Characteristics:**
- One card component (the coupon) with a tabbed head and dashed perforation across all three pages.
- Carbon purple is reserved for filled figures: IATA codes, flight numbers, times, counts.
- Jet red means act or void: primary button, VOID stamp, cancelled state, active nav item.
- Condensed airline grotesk caps for codes and labels; normal-width Archivo for body.
- Light is carbon paper; dark is navy night stock with lilac figures and no pure white text.

## Colors

A navy-and-paper palette with two ink accents: red for action, purple for data.

### Primary
- **Jet Red** (#D7262D): primary button fill, VOID stamp, cancelled state, the 3px rule under the shell, focus ring tint, caret. In dark it stays #D7262D as a fill.
- **Red Ink** (#B81E25): jet red as text on paper (VOID lettering, error text). Dark counterpart #FF8085.

### Secondary
- **Carbon Purple** (#4B2E83): figure ink. Every filled number on a coupon: codes, times, counts. Dark counterpart #CDBDF3.
- **Carbon-Copy Lilac** (#E9E2F6): secondary and imported coupons, selected chips, text selection. Dark counterpart #251C47 with ink #D9CCF7.

### Neutral
- **Carrier Navy** (#0D1B3D): shell, bottom bar, body ink. Dark shell #060E24.
- **Stock White** (#F2F2F0): page ground. Dark #0A1430.
- **Coupon White** (#FFFFFF): coupon and field surface. Dark coupon #13234A, field #0E1B3B.
- **Muted Ink** (#4E5874): labels and secondary text. Dark #A4AECB.
- **Hairline Rule** (#C6CCDE): coupon borders, perforation, dividers. Dark #2C3D6C; strong rule (inputs, outline buttons) is navy in light and #8E9AC0 in dark.
- **Nav Ink / Nav Active** (#B9C2DC / #FF6B70): bottom bar resting and active items. Dark #97A2C4 / #FF7A7F.
- **Status**: ok #17693F on #E1F1E8; warn #7A4D00 on #FBEFD6; bad uses red ink on #FBE4E4. Dark variants are #7FD6A6 on #12352A, #F2C46B on #3A2C10, #FF8085 on #3D1620.

### Named Rules
**The Carbon Figure Rule.** Numbers that are data (codes, times, flight numbers, counts) are carbon purple (`--tw-figure`). Prose, labels and headings are never purple.

**The Red Means Act Rule.** Jet red appears only for the primary action, VOID/cancelled, the shell underline and the active nav item. Never decorative.

**The Dark Is Not Inverted Rule.** Dark theme is navy stock with lilac figures. Body text is #E4E8F3, never pure white.

## Typography

**Display Font:** Archivo, variable weight 100-900 and width 62-125%, self-hosted in `assets/fonts` (latin and latin-ext woff2), fallback system-ui.
**Body Font:** Archivo at normal width.
**Label Font:** Archivo Narrow 400-700, self-hosted, fallback Archivo.

**Character:** A condensed airline grotesk for codes, tab heads and labels over a calm normal-width body. Tabular numerals are on for the whole body so columns of times align.

### Hierarchy
- **Display / Code** (800, `font-stretch:70%`, line-height .95-1, tracking .01-.02em): wordmark (30px, uppercase), route codes like BRI and MAD, large figures. Codes take `--tw-figure`.
- **Body** (400, 16px, tabular numerals): running text and field values.
- **Label** (Archivo Narrow 700, 12px, .12em tracking, uppercase, muted): coupon heads, field labels, `.tw-label`.
- **Figure** (Archivo Narrow 600, .03em tracking, carbon purple): inline figures inside text rows.
- **Button / Nav label** (Archivo Narrow 700, uppercase; buttons 15px, nav 11px at .08em): actions and tabs.

### Named Rules
**The Tight Display Rule.** Large type is compressed (70% width), heavy and tightly tracked. Wide tracking belongs only to small labels at 13px or less.

## Layout

A single phone column: `.wrap` caps at 520px centered with a 16px gutter; the navy shell bleeds full width. Coupons stack vertically with the next trip first, further trips as stacked coupon tabs. Tap targets are at least 44px (buttons) and 48-56px (nav items). The bottom `appnav` is fixed, five modules (Viaggi, Eventi, Ferie, Swap, FlightScan), with 96px of body bottom padding plus the safe-area inset so content clears it. Spacing is a small hand-set rhythm (9/14px coupon padding, 8px chip gaps, 16px gutters), not a formal scale.

## Elevation & Depth

Hybrid: tonal paper layering with one soft shadow on coupons. Light shadow is `0 1px 2px rgba(13,27,61,.10), 0 6px 16px -8px rgba(13,27,61,.22)`; dark is `0 1px 2px rgba(0,0,0,.4), 0 8px 20px -10px rgba(0,0,0,.6)`. The bottom bar carries an upward `0 -6px 18px -10px rgba(0,0,0,.45)`. Focus is a 2px red outline with 2px offset, plus a 3px red-tint ring (`rgba(215,38,45,.35)`, dark `rgba(255,128,133,.45)`) on fields.

### Named Rules
**The Paper Not Glass Rule.** Depth comes from a coupon sitting on ground, never from blur, translucency or gradient. Only modal backdrops are tinted (navy at .6).

## Shapes

Everything is 4px (`--tw-r`); the VOID stamp and red flag chip use 3px. Borders are 1px hairline rules; outline buttons and inputs use a strong 2px or 1px navy rule. The perforation is a 2px dashed rule with half-circle notches cut at both ends in ground colour. Icons are single-stroke line art at 1.75px (2px for plus, back, next, check), drawn as inline SVG masks.

## Components

### Coupon (signature)
The one card. White surface, 1px hairline border, 4px radius, paper shadow. A tabbed head (`.tw-coupon-head`) holds a condensed uppercase label on the left and a flag or date on the right, over a hairline bottom rule (9px 14px padding). Body content below carries codes and figures in carbon purple.

### Perforation
`.tw-perf`: 2px dashed hairline with 12px side margin and two 14px notch circles at the ends, filled with the ground colour. Separates the head/route from legs and crew, like a tear-off.

### Carbon Copy
`.tw-carbon`: lilac fill with purple ink and transparent border. Used for secondary, imported and selected coupons and chips (`.pchip.on`).

### VOID Stamp
`.tw-void::after`: the word VOID, condensed caps 20px, .14em tracking, red ink, 3px border, 3px radius, rotated -9deg, 85% opacity, vertically centered at the right. Cancelled and deleted items get stamped instead of removed.

### Red Flag Chip
`.nt-flag` (home): jet red fill, on-red text, condensed 13px, 3px 8px padding, 3px radius. Carries the trip date range in the coupon head.

### Shell Header
`.tw-shell`: carrier-navy bar, stock-white text, 3px jet-red bottom rule. `.tw-mark` is the TRIPHUB wordmark (Archivo 70% width, 800, 30px, uppercase) with a nav-on red `b` accent and an optional small narrow tag. `.tw-sync` is the 11px, .12em uppercase sync-state readout in nav ink.

### Bottom Navigation
`.appnav`: fixed navy bar, no blur, no radius, hairline top edge, upward shadow. Items are condensed 11px uppercase labels in nav ink over a 22px line icon; the active item (`.on` or `aria-current="page"`) turns #FF6B70 (dark #FF7A7F). Identical across home, Swap and FlightScan; the bar can slide away (`.navoff`).

### Buttons
`.tw-btn`: 44px minimum height, 0 18px padding, 4px radius, condensed 15px uppercase, 2px strong-rule outline. `.tw-btn-primary` fills jet red with white (dark #FFF3F3) text; the home primary action is "+ Nuovo viaggio". Focus uses the 2px red outline.

### Icons
`.ic` plus `.ic-*`: 20px masks painted with `currentColor`, so they inherit text colour. Set in theme.css: home, trip, ticket, swap, plane, sun, moon, phone, gear, menu, close, plus, back, next, list, bolt, train, bed, doc, camera, edit, download, check, help, users, search, trash, sync, pin, calendar, car, bus. Home adds `ic-snow` and `ic-warn` locally. Sizes: `.s` 15px, `.big` 44px in carbon purple.

### How pages load the system
Each page keeps its own `<style>` for layout and page-specific parts, then links `<link rel="stylesheet" href="/theme.css">` after it so the `--tw-*` tokens and shared components win. Pages alias their legacy variables to tokens (for example `--accent: var(--tw-red)`). `theme.css` also declares the `@font-face` rules; dark mode switches via `html[data-theme="dark"]` or `html.tw-dark`. Reduced-motion users get near-zero animation and transition durations.

## Do's and Don'ts

### Do:
- **Do** build every new card as a `.tw-coupon` with a `.tw-coupon-head` and, where it has sections, a `.tw-perf`.
- **Do** set filled figures in `--tw-figure` and codes in Archivo 70% width at weight 800.
- **Do** use `.ic-*` line icons, tinted with `currentColor`.
- **Do** reference `--tw-*` tokens; add a new token to theme.css rather than hard-coding a hex.
- **Do** VOID-stamp cancelled or deleted items.
- **Do** keep 4px radii and 44px minimum tap height.

### Don't:
- **Don't** use emoji or glyph characters as UI icons.
- **Don't** use gradients, glass, blur or translucent cards.
- **Don't** apply wide letter-spacing above 13px; large type stays tight.
- **Don't** colour prose, headings or labels carbon purple.
- **Don't** use jet red decoratively, or pure white text in dark theme.
- **Don't** use round corners above 4px, except the circular perforation notches.
