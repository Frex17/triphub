# TripHub

Phase: 5 Release
Track: Web
Next: Creare gli account crew su Supabase e aggiungere le email in crew_members, provare il login sulla preview, poi merge su main e togliere le regole anon

## Progetto
- PWA statica per crew: home (`index.html`), Swap Planner (`swap/`), FlightScan (`flightscan/`).
- API Vercel serverless in `api/` (endpoint non ufficiali Ryanair: fragili, uso personale).
- Dati solo nel `localStorage` del browser (`swapplanner.*`).
- Utenti: uso personale / crew, nessun lancio pubblico.
- Deploy: Vercel (triphub-eight.vercel.app). `main` = produzione; lavorare su branch.

## Convenzioni
- HTML/CSS/JS puro, nessuna build, nessun framework.
- Escape HTML con `esc()` prima di ogni `innerHTML` con dati utente.
- Stile: `theme.css` condiviso (token `--tw-*`, coupon, icone `.ic ic-*`), caricato dopo lo `<style>` di ogni pagina. Regole in DESIGN.md. Niente emoji come icone.
- Offline: `sw.js`. Se cambia la lista dei file base, alza `CACHE` (triphub-vN).
- Dati: sincronizzati su Supabase `sdksosnjtzkdgolntfrp` (tabelle triphub_*, swap_*, flightscan_trips) con chiave anon. Accesso ai dati da proteggere con login (vedi note di sessione).
- Locale: `python -m http.server 5173` dalla root (le API `/api` funzionano solo su Vercel).
