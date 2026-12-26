// SPDX-License-Identifier: Apache-2.0
// node --test tests/inference-guide.test.cjs
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { buildCheck, observeHead, describeStatus } = require("../scripts/inference-guide.js");

const routes = ["/v1/chat/completions", "/v1/completions", "/v1/responses"];
const methods = { HEAD: "--head", GET: "--include", OPTIONS: "--include --request OPTIONS" };
const html = fs.readFileSync(path.join(__dirname, "../inference/index.html"), "utf8");

for (const route of routes) {
  for (const [method, flags] of Object.entries(methods)) {
    test(method + " " + route + " stays credential-free and read-only", () => {
      const result = buildCheck(route, method);
      assert.equal(result.command, "curl --disable -sS --max-time 15 " + flags +
        " https://inference.a-11-oy.com" + route);
      assert.equal(result.code, method === "OPTIONS" ? "204" : "405");
      if (method !== "OPTIONS") assert.match(result.meaning, /Allow: POST, OPTIONS/);
      if (method === "HEAD") assert.match(result.meaning, /neither a response body nor a payment challenge/);
    });
  }
}

test("no POST, unsupported method or noncanonical command target", () => {
  for (const method of ["POST", "PUT", "PATCH", "DELETE", "get", "constructor", "", undefined]) {
    assert.throws(() => buildCheck(routes[0], method), RangeError);
  }
  for (const route of ["/chat/completions", "/v1/models", "/v1/responses/",
    "/v1/responses/child", "/v1/responses?x=1", "/v1/responses --location", "https://example.org"]) {
    assert.throws(() => buildCheck(route, "GET"), RangeError);
  }
});

test("the controls and no-script sample match the command builder", () => {
  assert.deepEqual([...html.matchAll(/<option>([^<]+)<\/option>/g)].map(m => m[1]), routes);
  assert.deepEqual([...html.matchAll(/name="method" value="([^"]+)"/g)].map(m => m[1]), Object.keys(methods));
  assert.match(html, /value="HEAD" checked/);
  const { url, ...fallback } = buildCheck(routes[0], "HEAD");
  assert.ok(fallback.command.endsWith(url));
  for (const [field, value] of Object.entries(fallback)) {
    assert.ok(html.includes('id="' + field + '">' + value + '<'), field);
  }
});

test("amount and time never stand in for settlement or delivery", () => {
  assert.match(html, /CANDIDATE_UNVERIFIED/);
  assert.match(html, /verifiedSettlementCount.*verifiedRevenueMicros.*unknown.*null/);
  assert.match(html, /leaves receipts unchanged/);
  assert.match(html, /Payment evidence alone cannot confirm delivery/);
});

test("page-level connection policy allows only the canonical HTTPS targets", () => {
  const sources = html.match(/connect-src ([^;]+)/)[1].split(" ");
  assert.deepEqual(sources, routes.map(route => "https://inference.a-11-oy.com" + route));
});

test("a browser check is one bounded, anonymous HEAD against the selected URL", async t => {
  const signal = new AbortController().signal;
  const stub = t.mock.method(globalThis, "fetch", async () =>
    new Response(null, { status: 405, headers: { Allow: "POST, OPTIONS" } }));
  await assert.rejects(observeHead("/v1/responses?alias", signal), RangeError);
  assert.equal(stub.mock.callCount(), 0);
  for (const [index, route] of routes.entries()) {
    const result = await observeHead(route, signal);
    assert.deepEqual(result, { status: 405, allow: true, challenge: false });
    assert.equal(stub.mock.callCount(), index + 1);
    assert.deepEqual(stub.mock.calls[index].arguments, ["https://inference.a-11-oy.com" + route, {
      method: "HEAD", mode: "cors", credentials: "omit", referrerPolicy: "no-referrer",
      redirect: "error", cache: "no-store", signal
    }]);
    assert.match(describeStatus(result), /CORS can hide headers/);
  }
});

test("ambiguous headers, method drift and challenges stay distinct without exposing response data", async t => {
  let reply;
  t.mock.method(globalThis, "fetch", async () => reply);
  for (const [status, headers, explanation] of [
    [405, {}, /missing or hidden/],
    [405, { Allow: "GET, POST, OPTIONS" }, /differs/],
    [405, { Allow: "POST, POST, OPTIONS" }, /differs/],
    [405, { Allow: "POST, OPTIONS", "PAYMENT-REQUIRED": "private-value" }, /Unexpected PAYMENT-REQUIRED/],
    [402, { "PAYMENT-REQUIRED": "private-value" }, /upstream gateway/],
    [200, {}, /Unexpected HEAD/]
  ]) {
    reply = new Response("private-body", { status, headers });
    const result = await observeHead(routes[0], new AbortController().signal);
    assert.match(describeStatus(result), explanation);
    assert.doesNotMatch(JSON.stringify(result), /private/);
    assert.equal(reply.bodyUsed, false);
  }
});

test("an aborted request cannot produce an observation", async t => {
  const request = new AbortController();
  t.mock.method(globalThis, "fetch", async (_, options) => options.signal.throwIfAborted());
  request.abort();
  await assert.rejects(observeHead(routes[0], request.signal), { name: "AbortError" });
});

test("Pages can fingerprint the guide's staged assets", () => {
  assert.ok(html.includes('href="/assets/inference-guide.css"'));
  assert.ok(html.includes('src="/scripts/inference-guide.js"'));
});
