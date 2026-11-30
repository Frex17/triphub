# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Ryanair cabin crew (a small group of colleagues identified by crewcode, e.g. SALIFR, AVILXI) planning their rosters, shift swaps, holidays and personal trips. Used mostly on the phone as an installed PWA, often between duties, one-handed, sometimes in dim light (crew rooms, hotels, night).

## Product Purpose

One suite for crew travel ops: plan trips together, see who is on which roster, organise duty swaps so the group can travel, and find Ryanair flights (direct or with a connection) for those trips. Success: a trip goes from idea to booked flights with the swaps sorted, without spreadsheets or group-chat chaos.

## Positioning

Built around the crew roster rhythm (roster numbers, blocks, ferie rules for full-time / part-time, B/HOL) and Ryanair's network, which generic travel planners do not know.

## Operating Context

- Home hub links five modules: Viaggi (trips), Eventi (events), Ferie (holiday blocks), Swap (Swap Planner, `swap/`), FlightScan (`flightscan/`).
- Modules pass data to each other: event -> trip -> swap group -> flight search; FlightScan results import back into trips.
- Bookings can be added by pasting a confirmation email, a link, or a screenshot (OCR with tesseract.js).
- Data syncs between devices through Supabase (`swap_events`, `flightscan_trips`, ...) with a local cache in `localStorage`; settings (theme Auto/Chiaro/Scuro) stay per phone.
- Interface language: Italian.

## Capabilities and Constraints

- Static HTML/CSS/JS, no build step, no framework; deployed on Vercel with serverless functions in `api/` that read unofficial Ryanair endpoints (fragile, personal use only).
- Crew list is hard-coded in `CREW_DB`; no login.
- Not a public product: no launch, no store, no marketing.

## Brand Commitments

Name "TripHub" stays. The current look is free to be replaced entirely; functions and content stay.

## Evidence on Hand

Real crew codes and names in code. No testimonials, metrics, or imagery; none to be invented.

## Product Principles

1. Phone first, one hand, readable at a glance in any light.
2. One suite: the three pages must feel like the same app.
3. Never lose a colleague's data: sync and local copy must stay intact.
4. Fewer taps between "we want to go" and "flights found".

## Accessibility & Inclusion

WCAG AA contrast in both light and dark themes; tap targets sized for one-handed use; respect `prefers-reduced-motion`.
