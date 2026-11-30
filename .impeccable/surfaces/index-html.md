---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["swap/index.html","flightscan/index.html"]
---

## Scope

Whole suite: home `index.html`, Swap Planner `swap/index.html`, FlightScan `flightscan/index.html`. Mode: Operate. Phone-first PWA for Ryanair cabin crew. Refinement of function, replacement of the visual world (user chose "Portabiglietti anni '60", catalog world vernacular-ephemera-jet-age-ticket-wallet). All logic, copy and data flows stay.

## Direction contract

THESIS: Every trip is a ticket coupon. Legs, swaps and bookings are coupons in one wallet that tear off or get VOID-stamped; the suite refuses the generic dark travel dashboard with glass cards and gradients.

OWN-WORLD: Carrier navy #0D1B3D shell and nav bar; coupon white #FFFFFF on stock white #F2F2F0 ground; jet red #D7262D for primary action, VOID and cancelled; carbon purple #4B2E83 for every filled figure (IATA codes, flight numbers, times, counts); carbon-copy lilac tint for secondary/import coupons. Condensed airline grotesk caps (Archivo, condensed width) for codes, tab heads and labels; Archivo normal width for body. Hairline-ruled fields, dashed perforations, tabbed coupon heads, 4px radii, no gradients, no glass, no emoji as UI (inline SVG line icons). Dark theme: navy ground, coupons become #13234A stock, figures lilac, no pure white text.

STORY: The crew member opens TripHub, sees the next trip as a coupon (codes, dates, crew), knows what is missing (swaps, flights, hotel), and jumps to Swap or FlightScan, which look like pages of the same wallet.

FIRST VIEWPORT: Home on a 390px phone: navy header with TRIPHUB wordmark and sync state; next-trip coupon (tab head with date, BRI→MAD in large carbon-purple condensed codes, perforation, legs, crew codes); further trips as stacked coupon tabs; navy bottom nav with 5 modules (Viaggi, Eventi, Ferie, Swap, FlightScan), active item red. Primary action: red "+ Nuovo viaggio".

FORM: Challenger, catalog world vernacular-ephemera-jet-age-ticket-wallet (chosen over the assigned route-chart direction). seed:fecb6808c244dd32. Signature move: coupon with tabbed head and perforation as the one card component across all three pages; cancelled/deleted states VOID-stamp instead of vanishing.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
