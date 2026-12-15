// ─── Auth helpers ──────────────────────────────────────────────────────────
// Backend: https://payment-razor.onrender.com (Deployed URL)
// Admin:   credentials are kept on the backend, not in this repo  |  Token expires: 8h
// Phone:   Send as 9876543210 — backend auto-adds +91
// Amount:  Send in rupees (e.g. 999 for ₹999) — backend converts to paise

const API_BASE = "https://payment-razor.onrender.com";
const TOKEN_KEY = "jsk_admin_token";

// ── Storage ────────────────────────────────────────────────────────────────
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}
function setToken(t) {
  localStorage.setItem(TOKEN_KEY, t);
}
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// ── Login ──────────────────────────────────────────────────────────────────
// Backend must expose:
//   POST /api/auth/login
//   Body: { email: string, password: string }
//   200:  { success: true,  token: "<jwt>" }
//   401:  { success: false, message: "Invalid credentials" }
export async function login(email, password) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.message || "Invalid credentials. Please try again.");
  }
  setToken(data.token);
  return data;
}

// ── Logout ─────────────────────────────────────────────────────────────────
export function logout() {
  clearToken();
}

// ── Authenticated fetch helper ─────────────────────────────────────────────
export async function authFetch(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
      Authorization: `Bearer ${token}`,
    },
  });
  if (res.status === 401) {
    clearToken();
    window.location.href = "/ca-firm/admin/login";
  }
  return res;
}

// ── Generate payment link ──────────────────────────────────────────────────
// Backend route: POST /api/payment/generate-link  (auth required)
// Body: { phone, amount, planName, customerName }  — ALL FOUR are required
//   phone:  10-digit number WITHOUT +91  (e.g. "9876543210")
//           Backend auto-prefixes +91 if not present
//   amount: plain rupees  (e.g. 999)  — backend converts to paise
// 200: { success: true, shortUrl, linkId }
export async function generatePaymentLink({ phone, amount, planName, customerName }) {
  // Strip +91 prefix if it was accidentally included — backend handles it
  const cleanPhone = phone.replace(/^\+?91/, "");
  const res = await authFetch("/api/payment/generate-link", {
    method: "POST",
    body: JSON.stringify({ phone: cleanPhone, amount, planName, customerName }),
  });
  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.message || "Failed to generate payment link.");
  }
  return data; // { shortUrl, linkId }
}

// ── List all generated links ───────────────────────────────────────────────
// Backend route: GET /api/payment/links  (auth required)
// 200: { success: true, count: N, links: [ { linkId, phone, customerName, planName, amount, shortUrl, status, createdAt } ] }
export async function fetchLinks() {
  const res = await authFetch("/api/payment/links");
  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.message || "Failed to load payment links.");
  }
  return data.links; // array
}
