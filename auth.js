// TripHub · login comune alle tre app (stesso dominio = una sola sessione).
// Uso: const sb = await (await import("/auth.js")).requireLogin();
// I dati su Supabase sono leggibili solo da chi ha fatto login ed è nella lista crew_members.
const SUPABASE_URL = "https://sdksosnjtzkdgolntfrp.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNka3Nvc25qdHprZGdvbG50ZnJwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEyMDU3MzQsImV4cCI6MjA5Njc4MTczNH0.BT-cI3Obd5TeBa5xN5ckrsC5xIm1MtMphXQABTiWVc8";

let clientP = null;
export function getClient() {
  if (!clientP) {
    clientP = import("https://esm.sh/@supabase/supabase-js@2.119.2").then((m) =>
      m.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true } })
    );
  }
  return clientP;
}

let loginP = null;
// Risolve col client quando c'è una sessione valida; altrimenti mostra il login e aspetta.
export function requireLogin() {
  if (!loginP) {
    loginP = getClient().then(async (sb) => {
      const { data } = await sb.auth.getSession();
      if (data && data.session) return sb;
      await showLogin(sb);
      return sb;
    });
  }
  return loginP;
}

// Token per chi chiama le REST API a mano (FlightScan).
export async function accessToken() {
  const sb = await requireLogin();
  const { data } = await sb.auth.getSession();
  return data && data.session ? data.session.access_token : null;
}

export async function currentEmail() {
  const sb = await getClient();
  const { data } = await sb.auth.getSession();
  return data && data.session ? data.session.user.email : null;
}

export async function logout() {
  const sb = await getClient();
  await sb.auth.signOut();
  location.reload();
}

function showLogin(sb) {
  return new Promise((resolve) => {
    const wrap = document.createElement("div");
    wrap.className = "tw-login";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-labelledby", "twLoginT");
    wrap.innerHTML =
      '<form class="tw-coupon tw-login-card" novalidate>' +
      '<div class="tw-coupon-head"><span id="twLoginT">Accesso crew</span><span class="tw-mark tw-login-mark">Trip<b>Hub</b></span></div>' +
      '<div class="tw-login-body">' +
      '<p class="tw-login-hint">Entra con l\'account che ti ha creato chi gestisce TripHub. Resti dentro su questo telefono.</p>' +
      '<label class="tw-label" for="twEmail">Email</label>' +
      '<input id="twEmail" type="email" autocomplete="username" inputmode="email" required>' +
      '<label class="tw-label" for="twPass">Password</label>' +
      '<input id="twPass" type="password" autocomplete="current-password" required>' +
      '<p class="tw-login-err" role="alert" hidden></p>' +
      "</div>" +
      '<div class="tw-perf"></div>' +
      '<div class="tw-login-foot"><button class="tw-btn tw-btn-primary" type="submit">Entra</button></div>' +
      "</form>";
    document.body.appendChild(wrap);
    const form = wrap.querySelector("form");
    const err = wrap.querySelector(".tw-login-err");
    const btn = wrap.querySelector("button");
    wrap.querySelector("#twEmail").focus();
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = wrap.querySelector("#twEmail").value.trim().toLowerCase();
      const password = wrap.querySelector("#twPass").value;
      err.hidden = true;
      if (!email || !password) { err.textContent = "Scrivi email e password."; err.hidden = false; return; }
      btn.disabled = true; btn.textContent = "Controllo…";
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) {
        err.textContent = /invalid/i.test(error.message)
          ? "Email o password sbagliate. Riprova o chiedi a chi gestisce TripHub."
          : "Accesso non riuscito: " + error.message;
        err.hidden = false; btn.disabled = false; btn.textContent = "Entra";
        return;
      }
      // account valido ma non nella lista crew: niente dati, meglio dirlo subito
      const { data: me } = await sb.from("crew_members").select("email").limit(1);
      if (!me || !me.length) {
        await sb.auth.signOut();
        err.textContent = "Questo account non è nella lista crew di TripHub. Chiedi di essere aggiunto.";
        err.hidden = false; btn.disabled = false; btn.textContent = "Entra";
        return;
      }
      wrap.remove();
      resolve();
    });
  });
}
