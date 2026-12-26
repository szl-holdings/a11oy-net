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

function describeStatus({ status, allow, challenge }) {
  if (status === 402) return "Unexpected challenge status. An upstream gateway may have answered first. Stop without paying.";
  if (challenge) return "Unexpected PAYMENT-REQUIRED header on HEAD. Stop without paying.";
  if (status !== 405) return "Unexpected HEAD status. Inspect the headers with curl.";
  if (allow === null) return "Allow is missing or hidden by CORS. Inspect the headers with curl.";
  if (!allow) return "Allow differs from the proposed POST, OPTIONS policy. Inspect the headers with curl.";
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
  return {
    status: response.status,
    allow: allow === null ? null : allow.split(",").map(method => method.trim()).sort().join(",") === "OPTIONS,POST",
    challenge: response.headers.has("PAYMENT-REQUIRED")
  };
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
    probe.disabled = false;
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
    probe.disabled = true;
    observation.textContent = "Checking HEAD " + route + "…";
    const timeout = setTimeout(() => request.abort(), 8000);
    try {
      const result = await observeHead(route, request.signal);
      if (active !== request || request.signal.aborted) return;
      const time = new Date().toISOString().slice(0, 19).replace("T", " ");
      observation.textContent = time + " UTC · HEAD " + route + " · HTTP " + result.status + ". " + describeStatus(result);
    } catch {
      if (active !== request) return;
      observation.textContent = request.signal.aborted
        ? "No status after eight seconds. Run the curl command for a separate check."
        : "Status unavailable. Browser policy, CORS, a redirect or the network may have blocked this check. Try the curl command.";
    } finally {
      clearTimeout(timeout);
      if (active === request) {
        active = null;
        probe.disabled = false;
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
if (typeof module === "object") module.exports = { buildCheck, describeStatus, observeHead };
