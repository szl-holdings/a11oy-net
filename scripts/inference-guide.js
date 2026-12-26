// SPDX-License-Identifier: Apache-2.0
"use strict";

// Keep the command constrained even if a select value changes in the DOM.
// POST is intentionally absent. The page never runs the generated command.
function buildCheck(route, method) {
  const routes = ["/v1/chat/completions", "/v1/completions", "/v1/responses"];
  if (!routes.includes(route) || !["GET", "HEAD", "OPTIONS"].includes(method)) {
    throw new RangeError("Choose a canonical endpoint and a read-only method.");
  }

  const flags = { HEAD: "--head", GET: "--include", OPTIONS: "--include --request OPTIONS" };
  const url = "https://inference.a-11-oy.com" + route;
  const command = "curl --disable -sS --max-time 15 " + flags[method] + " " + url;
  if (method === "OPTIONS") {
    return {
      url, command, code: "204", reason: "No Content",
      meaning: "The guard handles OPTIONS locally. Expect an empty response body and no payment challenge."
    };
  }
  return {
    url, command, code: "405", reason: "Method Not Allowed",
    meaning: method === "HEAD"
      ? "Look for Allow: POST, OPTIONS. HEAD should return neither a response body nor a payment challenge."
      : "Look for Allow: POST, OPTIONS. GET should be rejected before the guard requests payment."
  };
}

function describeStatus({ status, allow, challenge, cached }) {
  if (status === 402) return "Unexpected challenge status. An upstream gateway may have answered first. Stop without paying.";
  if (challenge) return "Unexpected PAYMENT-REQUIRED header on HEAD. Stop without paying.";
  if (status === 401 || status === 403) return "Access was denied. This check cannot establish account access or entitlement.";
  if (status === 429) return "Rate limited. Check Retry-After in the response before trying again.";
  if (status === 503) return "Service unavailable. This does not establish why the gateway declined the check.";
  if (status === 504) return "The gateway timed out. The route policy is unknown.";
  if (status !== 405) return "Unexpected HEAD status. Inspect the headers with curl.";
  if (cached) return "The reply may be cached. It cannot confirm the current route policy.";
  if (allow === null) return "Allow is missing or hidden by CORS. Inspect the headers with curl.";
  if (!allow) return "Allow differs from the POST, OPTIONS policy. Inspect the headers with curl.";
  return "Allow: POST, OPTIONS. No challenge is visible. CORS can hide headers, so confirm with curl.";
}

// Reduce exposed headers to policy observations. Never read payment data or a response body.
async function observeHead(route, signal) {
  const check = buildCheck(route, "HEAD");
  const response = await fetch(check.url, {
    method: "HEAD", mode: "cors", credentials: "omit", referrerPolicy: "no-referrer",
    redirect: "error", cache: "no-store", signal
  });
  if (response.status < 100 || response.status > 599) throw new Error("No readable HTTP status");
  const allow = response.headers.get("Allow");
  const age = response.headers.get("Age");
  const policy = response.headers.get("Cache-Control") || "";
  // Cache-Control is CORS-safelisted. Age can be hidden, so require the
  // guard's explicit no-store directive even when Age is unavailable.
  const cached = (age !== null && age.trim() !== "0") ||
    !policy.split(",").some(token => token.trim().toLowerCase() === "no-store");
  return {
    status: response.status, cached,
    allow: allow === null ? null : allow.split(",").map(method => method.trim()).sort().join(",") === "OPTIONS,POST",
    challenge: response.headers.has("PAYMENT-REQUIRED")
  };
}

const LIMIT_MS = 8000;

// The browser can resume a pending fetch before an overdue timer. In both
// orders discard late observations, even if the transport ignores abort().
async function boundedHead(route, controller, now = () => performance.now()) {
  const started = now();
  let timer;
  try {
    const deadline = new Promise((_, reject) => {
      timer = setTimeout(() => {
        controller.abort();
        reject(new Error("HEAD deadline exceeded"));
      }, LIMIT_MS);
    });
    const result = await Promise.race([observeHead(route, controller.signal), deadline]);
    const elapsed = now() - started;
    if (elapsed >= LIMIT_MS) controller.abort();
    if (controller.signal.aborted) throw new DOMException("HEAD cancelled", "AbortError");
    return { ...result, elapsedMs: Math.floor(elapsed) };
  } finally {
    clearTimeout(timer);
  }
}

function setupGuide() {
  const byId = id => document.getElementById(id);
  const controls = byId("controls");
  const copy = byId("copy");
  const feedback = byId("copied");

  const panel = byId("probe-panel");
  const probe = byId("probe");
  const observation = byId("observation");
  let active;

  function clearProbe() {
    active?.abort();
    active = null;
    probe.removeAttribute("aria-disabled");
    observation.textContent = "";
  }

  function update() {
    clearProbe();
    const method = controls.querySelector('input[name="method"]:checked').value;
    const check = buildCheck(byId("route").value, method);
    for (const id of ["command", "code", "reason", "meaning"]) byId(id).textContent = check[id];
    panel.hidden = method !== "HEAD" || !window.fetch || !window.AbortController;
    feedback.textContent = "";
  }

  controls.addEventListener("change", update);
  window.addEventListener("pagehide", clearProbe);
  probe.addEventListener("click", async () => {
    if (panel.hidden || active) return;
    const route = byId("route").value;
    const request = new AbortController();
    active = request;
    probe.setAttribute("aria-disabled", "true");
    observation.textContent = "Checking HEAD " + route + "…";
    try {
      const result = await boundedHead(route, request);
      if (active !== request || request.signal.aborted) return;
      const time = new Date().toISOString().slice(0, 19).replace("T", " ");
      observation.textContent = time + " UTC · HEAD " + route + " · HTTP " + result.status + " · " +
        result.elapsedMs + " ms. " + describeStatus(result);
    } catch {
      if (active !== request) return;
      observation.textContent = request.signal.aborted
        ? "No status after eight seconds. Run the curl command for a separate check."
        : "Status unavailable. Browser policy, CORS, a redirect or the network may have blocked this check. Try the curl command.";
    } finally {
      if (active === request) {
        active = null;
        probe.removeAttribute("aria-disabled");
      }
    }
  });
  copy.addEventListener("click", async () => {
    const command = byId("command").textContent;
    let message;
    try {
      await navigator.clipboard.writeText(command);
      message = "Command copied.";
    } catch {
      message = "Clipboard unavailable. Select the command above and copy it manually.";
    }
    if (byId("command").textContent === command) feedback.textContent = message;
  });

  update();
  controls.hidden = false;
  copy.hidden = false;
}

if (typeof document === "object") setupGuide();
if (typeof module === "object") module.exports = { buildCheck, describeStatus, observeHead, boundedHead };
