**The estate's proof surface: verification pages, evidence walls, and checkable claims for everything SZL publishes.**

Demo: https://a11oy.net · Verify in 60s: `git clone https://github.com/szl-holdings/a11oy-net && cd a11oy-net && python -m pytest -q`

# a11oy Proof Registry
<!-- szl:header v1 -->
<!-- Native identity: szl-brand@4309f6fce89179331b0b3ed8c99494e76c5be256; Orbit v2 icon. -->
<p>
  <a href="https://github.com/szl-holdings">
    <img src="https://raw.githubusercontent.com/szl-holdings/szl-brand/4309f6fce89179331b0b3ed8c99494e76c5be256/kit/logos/orbit-v2/suite/szl-icon-32.svg" alt="SZL Holdings — Orbit v2" width="32" height="32" />
  </a>
</p>

**Control before action. Evidence after.**

[Product](https://a-11-oy.com) · [Proof](https://a11oy.net) · [GitHub organization](https://github.com/szl-holdings)
<!-- /szl:header -->

<p align="center">
  <img src="assets/a11oy-net-social.png" alt="a11oy.net — separately hosted first-party proof registry" width="960" />
</p>

[`a11oy.net`](https://a11oy.net) is the canonical public proof/registry for
[a11oy](https://a-11-oy.com) (subtitle only: Alloy by SZL Holdings). Domain lock:
this origin is the RECORD. Hub atlas and ROADMAP live here, not on `.com`.
Interactive `/verify` stays on
[a-11-oy.com/verify](https://a-11-oy.com/verify) and is not cloned. There is no `/investor` route;
investor review is [`/diligence/#investors`](https://a11oy.net/diligence/#investors).
This origin is a separate failure domain from a-11-oy.com and its Hugging Face
Space; independent reachability requires a fresh host readback.

Header on both origins: **Product | Proof**. Product ↗ → `https://a-11-oy.com`.
Proof is the current surface here.

The product experience and the evidence experience are intentionally separate.
Header lockup: **Product | Proof**, linking
[https://a-11-oy.com](https://a-11-oy.com) and
[https://a11oy.net](https://a11oy.net) with those exact words.

A product link proves location and remains `NOT PROBED · UNKNOWN` here. A
schema-valid public Hub runtime stage is only a bounded, point-in-time
`REPORTED` transport observation. Reachability of a URL is `REACHABLE` only,
never quality. Neither proves capability, safety, uptime, or deployed
equivalence.

## Scope and data boundary

`a11oy.net` is the canonical public proof/registry for a11oy, and this origin is the RECORD. The OAC release RECORD at `/oac/` is a dated, synthetic-only source/Hub/CI snapshot; its static page does not probe the current provider or handle patient data.

## Start here

- **Review evidence:** open [a11oy.net](https://a11oy.net).
- **Use the product:** open [a-11-oy.com](https://a-11-oy.com).
- **Read RECORD:** open [a11oy.net/record/](https://a11oy.net/record/).
- **Decision Integrity RECORD:** open [a11oy.net/decision/](https://a11oy.net/decision/). Evaluate on [a-11-oy.com/decision](https://a-11-oy.com/decision) and vanity paths `/terra` `/aegis` `/puriq-markets` `/counsel`. Kernel is not run here. Hub Spaces are not required.
- **OAC release RECORD:** open [a11oy.net/oac/](https://a11oy.net/oac/) for a dated, synthetic-only source/Hub/CI snapshot. This static page does not probe the current provider or handle patient data.
- **Verify a receipt interactively:** use
  [https://a-11-oy.com/verify](https://a-11-oy.com/verify). Do not clone that tool here.
- **Inspect source:** begin with the
  [a11oy repository](https://github.com/szl-holdings/a11oy).
- **Developer docs:** read [`docs/developers/`](docs/developers/README.md), the
  maintained home of the developer guides (quickstart, API reference, SDK drop-in,
  MCP integration, verification), consolidated 2026-12-16 from
  [szl-holdings/developers](https://github.com/szl-holdings/developers). Edit them here.
- **Browse public artifacts:** inspect the Hub atlas on this origin, or
  [SZLHOLDINGS on Hugging Face](https://huggingface.co/SZLHOLDINGS).

## Audience routes

- **Evidence registry:** [`/`](https://a11oy.net/) is the RECORD: Hub atlas,
  ROADMAP cards, 90-second diligence table, and browser-observed metadata live here.
- **Investor diligence:** [`/diligence/#summary`](https://a11oy.net/diligence/#summary)
  is the 90-second SNAPSHOT / MEASURED / ROADMAP / UNAVAILABLE table, then thesis, source,
  and boundaries. There is no `/investor` route.
- **RECORD:** [`/record/`](https://a11oy.net/record/) is the canonical receipt
  **index** on this origin — pointers, not a receipt database. This repository
  has no receipt store. Live receipts stay on the product Space (Khipu +
  `/data SZLHOLDINGS/szl-evidence` + `/api/lake/v1/receipts`).
  [`/record.json`](https://a11oy.net/record.json) is the machine contract.
  Interactive verify stays at
  [https://a-11-oy.com/verify](https://a-11-oy.com/verify).
- **Hub atlas:** [`/#atlas`](https://a11oy.net/#atlas) inventories public HF and
  GitHub surfaces. [`/atlas.json`](https://a11oy.net/atlas.json) is a fetchable
  historical September 25 observation; the newer generated public Hub inventory
  is [`/public-inventory.json`](https://a11oy.net/public-inventory.json).
- **Dated notes:** [`/notes/`](https://a11oy.net/notes/) and
  [`CHANGELOG.md`](https://a11oy.net/CHANGELOG.md).
- **Developer diligence:** [`/diligence/#developers`](https://a11oy.net/diligence/#developers)
  starts from executable validation and machine-readable contracts.
- **Product handoffs:** [`/chat/`](https://a11oy.net/chat/) and
  [`/code/`](https://a11oy.net/code/) remain live URLs as one-line Diligence
  handoffs, not top-level nav peers. They do not claim product readiness.
  Interactive receipt verify stays on [a-11-oy.com/verify](https://a-11-oy.com/verify).
- **Atelier lab:** [`/atelier/`](https://a11oy.net/atelier/) is a static, source-linked model walk. Its canonical playable Space remains [`SZLHOLDINGS/szl-atelier`](https://huggingface.co/spaces/SZLHOLDINGS/szl-atelier), and canonical source remains [`szl-holdings/szl-atelier`](https://github.com/szl-holdings/szl-atelier). JavaScript parseability is locally regression-tested; model quality, runtime readiness, retraining, and energy remain outside this proof-origin contract.
- **Machine readers:** [`/evidence.json`](https://a11oy.net/evidence.json) states
  the evidence contract, while [`/llms.txt`](https://a11oy.net/llms.txt) routes
  automated readers without extending any claim.
- **Exact static source witness:**
  [`/.well-known/szl-source.json`](https://a11oy.net/.well-known/szl-source.json)
  is stamped only in the isolated Pages artifact. Its revision identifies the
  Git commit used to assemble those static bytes. A fresh readback must still
  prove that revision is the current protected, GitHub-verified `main`; the
  document does not establish product-runtime readiness, uptime, or signing.
  When that canonical public URL disagrees with protected main, the
  [read-only edge-cache diagnostic](docs/proof-edge-cache-boundary.md) can
  compare its bytes against four TLS-verified GitHub Pages origins without
  changing Cloudflare, weakening the edge security gate, or claiming runtime.
- **Static route scope:** [`/health.json`](https://a11oy.net/health.json) is a
  committed static JSON document. Receiving it proves only that this exact path
  was served. It is not runtime health, not DSSE-LIVE, and not an uptime claim.
  `signer` is `unavailable`: this origin has no DSSE signer and no local key.
  `UNSIGNED-LOCAL` would be wrong here. `sha` is the last published main
  revision; a static file cannot contain its own future commit SHA. ÑAWI
  owns the locked-proven formula count; this document does not.
  [`/readyz/`](https://a11oy.net/readyz/) is an HTML directory route; GitHub
  Pages may 301 `/readyz` to `/readyz/`. That 301 lands on HTML, not JSON. Do
  not treat `/readyz` as a health URL. `/healthz` is not published: GitHub
  Pages returns 404 HTML for that path. That 404 is not a health probe. Do not
  register `/healthz` as a health URL.
  [`/api/build-info/`](https://a11oy.net/api/build-info/) does not publish or
  claim an immutable source revision or product-runtime readiness.

## Architecture

The registry is a dependency-light static site configured for GitHub Pages.
The committed `CNAME` file is `a11oy.net`; prior public DNS observations pointed
to GitHub Pages. Recheck current DNS and response bytes before asserting live
reachability. Product source (`a11oy_canonical_domain.py`) may
SUNSET-301 `a11oy.net` → `a-11-oy.com` only when that Host header is routed
into the product app. Do not assume this origin is a product host, and do
not add product routes such as `/api/lake` here.

```text
visitor browser
  ├─ static evidence and product links → NOT PROBED · UNKNOWN
  └─ public metadata reads → Hugging Face APIs
       ├─ fail-closed Space-stage policy → bounded REPORTED transport state
       └─ shared admission policy → reported artifact cards
```

No application backend, account, token, model weight, dataset payload, or
private resource is required. The browser reads public Hub listing metadata for
models, datasets, collections, and buckets, plus transport-stage metadata for
the curated Spaces bound in `/estate/hf-current.json` `live_space_cards`: the
`spaces.json` keep policy intersected with the public listing, five in the
committed 2026-11-02 observation. A row that does not match its committed
binding is never probed. Interactive Spaces are not enumerated into generated
registry cards, and Killinchu-named resources remain excluded.

If an upstream read fails, the page preserves the static evidence index and
reports `PARTIAL` or `UNAVAILABLE`; it does not substitute cached capability
claims.

## Evidence contract

| Label | Meaning on this surface |
| --- | --- |
| `SNAPSHOT` | A dated historical observation or catalog copy; not a live readback or current state. |
| `MEASURED` | Direct observation with a disclosed source and context. |
| `REPORTED` | Public upstream metadata; not independently measured here. |
| `MODELED` | Simulated or analytically derived. |
| `HEURISTIC` | A bounded rule or score, not a proof. |
| `UNKNOWN` | Evidence is insufficient. |
| `UNAVAILABLE` | The relevant source could not be inspected. |

Operational status is separate from evidence class. Hub `RUNNING` state is
transport metadata and does not establish end-to-end capability.

Nine machine contracts are checked by `scripts/check_evidence_bindings.py`:
`/evidence.json`, `/atlas.json`, `/estate.json`, `/origin.json`,
`/estate/hf-current.json`, `/models.json`, `/spaces.json`, and both dated PyPI
provenance records. A `MEASURED` claim in any of them needs a same-object
`evidence_uri` and SHA-256 `evidence_digest` resolving to exact published
witness bytes. Their unwitnessed observations remain `SNAPSHOT`, while carried
benchmark assertions remain `REPORTED`. This is not a whole-registry
certification: raw Hub/PyPI response witnesses and a site-wide census still
need separate review. `/evidence.json` keeps those exceptions explicit.
`/spaces.json` v2 replaces the unsupported historical `cut.measured` name
with `cut.snapshot_total`; clients using that field must update explicitly.
The dated `/stalled.json` record still names v1.2.0 at a mutable URL; it is
preserved unchanged, and the referenced older source is pinned at
[`2ee4a7f:spaces.json`](https://github.com/szl-holdings/a11oy-net/blob/2ee4a7fe44085c43e61e7e665e304555b415d1f4/spaces.json).

The kernel chip binds live `/api/a11oy/v1/honest` `locked_formula_count` and
paints **8** only when that field is exactly 8; otherwise **N/A** /
**UNAVAILABLE**. Catalog `LOCKED-PROVEN=25` stays labelled as genome catalog,
not the kernel. Lean-8 ≠ genome-144. Lambda uniqueness remains
**Conjecture 1**, advisory and not a theorem. The trust ceiling is `0.97`,
never 100%.

## Local verification

The repository has no build step. Run the dependency-free contracts from the
repository root:

```bash
python scripts/check_proof_surface.py
python scripts/check_evidence_bindings.py
python scripts/check_diligence_surface.py
python scripts/check_security_headers.py
python scripts/check_honest_kernel_bind.py
node scripts/check_atlas_policy.mjs
node scripts/check_probe_policy.mjs
node scripts/check_honest_kernel_bind.mjs
python -m unittest tests.test_evidence_bindings tests.test_generate_hf_inventory
```

The checks validate:

- canonical, Open Graph, Twitter, JSON-LD, sitemap, and security discovery;
- local links and social-preview assets;
- keyboard navigation, live-state announcements, and no-script behavior;
- fail-closed atlas admission and honest evidence labels;
- fail-closed Hugging Face runtime-stage classification while product links stay unprobed;
- kernel chips bind `/honest` `locked_formula_count` (8 or N/A / UNAVAILABLE);
- exclusion of interactive Spaces and Killinchu-named resources;
- the investor/developer diligence room, static machine contract, `llms.txt`,
  branded 404, SVG mark, and no-JavaScript route boundaries;
- the committed edge-security contract without promoting it to deployed state.

For browser interaction checks, make Playwright and Chromium available locally,
then run `node tests/proof-navigation.browser.cjs`. An existing Chromium may be
selected with `PROOF_BROWSER_EXECUTABLE`; `PROOF_BROWSER_ARTIFACTS` names an optional
screenshot directory. Set `PROOF_BROWSER_ROOT` to an isolated Pages artifact to
check the files that will be published, including their content-addressed resource
requests. Otherwise the harness serves this checkout. It blocks every external
request and checks six viewport sizes, the mobile disclosure's keyboard order and
dismissal, full dossier text, readable motion states, forced-color focus, and the
script-free Record and Diligence navigation. These observations concern local
static-file behavior; they do not establish a deployed revision or runtime readiness.

## Repository map

| Path | Responsibility |
| --- | --- |
| `index.html` | Accessible product narrative, 90-second table, RECORD, live reads, and registry UI. |
| `diligence/index.html`, `assets/diligence.css` | Investor/developer diligence paths, 90-second table, and print-safe presentation. |
| `record/index.html`, `record.json` | Canonical RECORD index of pointers; no receipt store; links to `.com /verify`. |
| `oac/index.html`, `oac/release.json` | Dated OAC synthetic release record; no scoring runtime, live probe, or clinical result path. |
| `docs/developers/` | Maintained Markdown developer guides consolidated from `szl-holdings/developers`; not published as pages here. |
| `CNAME` | GitHub Pages host is `a11oy.net`. This origin is not a product host. |
| `atlas.json` | Fetchable Hub snapshot + GitHub inventory. |
| `scripts/generate_hf_inventory.py`, `.github/workflows/hf-inventory-refresh.yml` | The only writer of Hub counts here: regenerates current inventory and page fields from the unauthenticated Hub API after matching all model, dataset, and Space IDs to an immutable signed A11oy manifest; the workflow reruns it daily and proposes a reviewed PR whose commit GitHub signs (`scripts/verified_commit_payload.py`). No Hugging Face token. |
| `public-membership.json`, `estate/canonical-hf-manifest.json` | Current public repository membership and exact retained canonical source bytes. The record binds the GitHub source revision, Git blob, SHA-256, scope, and counts. A source movement during observation, visibility ambiguity, or membership drift blocks generation. |
| `public-membership.observed-2026-09-10.json` | Exact September 10 membership receipt retained as history; its observation, source, counts, and evidence are not relabelled. |
| `notes/index.html`, `CHANGELOG.md` | Dated notes / status pointers. |
| `evidence.json`, `llms.txt` | Machine-readable evidence boundaries and automated-reader routing. |
| `health.json` | Only health document: committed static JSON; `signer=unavailable`; `sha` is last published main; not runtime, not DSSE-LIVE, not uptime. |
| `.well-known/szl-source.json`, `scripts/stamp_source_witness.py` | Unstamped source template and artifact-only exact Git revision stamp; canonical presence is a static deployment witness, not runtime health. |
| `readyz/index.html` | HTML directory reachability only; never a health URL. `/healthz` is not published. |
| `api/build-info/index.html` | Static surface scope without an immutable build-identity claim. |
| `chat/index.html`, `code/index.html` | Truthful cross-domain product gateways with no local execution claim. |
| `404.html`, `assets/a11oy-mark.svg` | Branded recovery route and shared SVG identity mark. |
| `site.webmanifest`, `manifest.webmanifest` | Byte-identical application metadata aliases. |
| `scripts/atlas_policy.js` | Shared browser/Node artifact-admission policy. |
| `scripts/check_atlas_policy.mjs` | Executable policy regression contract. |
| `scripts/probe_policy.js` | Shared browser/Node runtime-metadata observation policy. |
| `scripts/check_probe_policy.mjs` | Malformed, transitional, terminal, and `RUNNING` stage regressions. |
| `scripts/honest_kernel_bind.js` | Fail-closed `/honest` `locked_formula_count` kernel-chip bind. |
| `scripts/check_honest_kernel_bind.mjs` | Exact-8 / N/A / UNAVAILABLE regressions for the kernel bind. |
| `scripts/check_honest_kernel_bind.py` | HTML/CSP contract: no hardcoded kernel 8; catalog 25 labelled. |
| `scripts/check_proof_surface.py` | Metadata, accessibility, and truth-surface guard. |
| `scripts/check_diligence_surface.py` | Diligence, machine-contract, no-script, and recovery-route guard. |
| `_headers`, `scripts/check_security_headers.py` | Versioned edge policy and fail-closed static/live validator. GitHub Pages does not apply `_headers`. |
| `scripts/edge_security_readback.py`, `.github/workflows/edge-security-readback.yml` | Read-only exact-main, source-witness, Pages, TLS, DNSSEC, live-header **and seven public proof-route** readbacks with a bounded generated receipt. Checks `/record.json`, `/record/`, `/evidence.json`, `/public-inventory.json`, `/diligence/`, `/diagrams/`, and `/estate/hf-current.json` for exact unauthenticated GET/200, expected media type and document markers. The full and compact inventory responses must each match the SHA-256 of the corresponding file from the protected release checkout. A Cloudflare challenge, x402 quote, redirect or malformed payload is a route-level FAIL—not evidence of deployment, payment, universal availability or runtime readiness. |
| `robots.txt`, `sitemap.xml` | Public search discovery. |
| `.well-known/security.txt` | Canonical security-reporting route. |

Native-kernel source manifests bind four repository namespaces: models, datasets,
Spaces, and kernels. Each `(kind, id)` is counted once, so a model mirror and a
native kernel with the same name remain distinct repositories. All four observed
sets must equal the immutable source membership; a missing or different kernel
set blocks publication. These captures use membership scope/schema v2, inventory
v5, and compact-current v2. Older three-kind captures keep their historical v1
membership and v4 inventory semantics and are not silently relabelled.
The reserved public `README` Space is included when independently observable.
An unauthenticated 401 on that direct read is an explicit not-publicly-observed
receipt, not a public row. A 401 cannot distinguish private from absent, so the
receipt does not classify the Space as private or deleted and does not change
its visibility. If the canonical manifest still lists it, membership drift still
blocks publication.
Primary repository listings and the canonical manifest require object records
with owned string IDs and one nonempty repository name. Dot names, extra path
segments, query or fragment delimiters, whitespace, and C0, DEL, or C1 controls are
rejected even when the malformed ID appears in both source and observation.
Malformed listing shapes stop generation before any output is written.
These checks reject ambiguous names; they do not implement the full Hub naming grammar.
Collections and buckets remain auxiliary resources outside repository membership.
Their listings must separately prove an explicit boolean `private: false`, a
unique identity owned by `SZLHOLDINGS`, and available detail observations.
The same name checks, including C0, DEL, and C1 rejection, apply to auxiliary IDs.
Collection details must bind the requested slug and provide a valid items list;
an explicit empty list is distinct from a missing or malformed observation.
Collection members may reference other owners or non-repository resources.
Missing bucket trees cannot be published as observed empty buckets.
If this validation stops a refresh, inspect the public API response and restore
an unambiguous observation before retrying. Do not replace unknown visibility
with public, drop malformed rows to force counts, or change the canonical
membership source to clear an auxiliary observation error. Repository membership
drift remains a separate blocking condition.
Membership failures include the immutable canonical revision and Git blob,
counts of IDs present only in each source, and the first 20 sorted IDs per side.
Use that bound diagnostic to reconcile the observation; samples may be truncated
and do not authorize changing the canonical membership or publishing output.
Listing alignment and source binding do not establish runtime readiness, model
quality, or permission to publish a product release.

## Publishing and security

Changes ship through a protected pull request. The exact reviewed head must
pass the link, asset, proof-surface, admission-policy, and doctrine guards
before normal merge.

### GitHub Pages exact-source deployment

The repository carries a pinned GitHub Actions Pages pipeline in
`.github/workflows/link-check.yml`. The protected PR context named
`pages build and deployment` remains a candidate-only build: it never deploys
a pull request. It copies only files tracked by the exact checked-out commit
into an isolated staging directory, excludes `.git` and `.github`, and stamps
`health.json` plus `/.well-known/szl-source.json` only in that staging copy.
The committed source templates are not rewritten. The artifact preserves
`.nojekyll` and `.well-known/security.txt`.

`scripts/fingerprint_frontend_assets.py` gives staged CSS and JavaScript their
full SHA-256 filenames and rewrites only actual stylesheet/script resource
attributes in staged HTML. CSS imports and the reviewed dynamic loader sites in
the Flow/Holo scripts resolve to their dependencies' content-addressed paths
before the parent is hashed. A changed dependency therefore rotates the parent's
URL as well. Original canonical asset paths remain available; inline scripts,
runtime data, JSON evidence, and machine-contract bytes are preserved. The
deterministic `/frontend-assets.json` binds canonical and served asset hashes,
changed document hashes, and the exact source revision. Its scope is static
asset delivery. It makes no runtime or capability claim.

This prevents a fresh HTML response from combining with an older cached CSS/JS
response at the same URL. Check the published resource URLs and live behavior
after deployment; a successful Pages job alone does not establish CDN freshness.

The Pages provider was observed as `build_type=workflow` on 2026-10-03 UTC. A
main-branch push builds and deploys automatically; an operator may also
explicitly dispatch the workflow from `main` with `deploy=true`. Both paths
check out `github.sha`, prove the local checkout is that exact revision, and
re-read protected `main` immediately before deployment. If `main` moved,
deployment fails closed rather than publishing a stale artifact. The
[October 3 main run](https://github.com/szl-holdings/a11oy-net/actions/runs/37080908308)
completed successfully for `68ec09e303d215eebdc5c6268519406820025f9d`;
a cache-busted public
`/health.json` read returned that SHA with `signer=unavailable` and
`uptime=NOT_MEASURED`. That dated result is not a promise about later revisions.

The pipeline uses immutable action revisions, keeps source build permissions
separate from deployment permissions, and grants `pages: write` plus
`id-token: write` only to the deploy job. The deployment establishes an exact
static-source binding only. It does not prove runtime health, signing, uptime,
or live response headers.

During the 2026-10-02/03 UTC readbacks, public HTTPS through Cloudflare and a
direct TLS read of the GitHub Pages origin both worked, but the Pages API reported
`https_certificate.state=bad_authz` and `https_enforced=false`. The observed
origin certificate expires on 2026-10-14. This is an origin-renewal risk, not
evidence of a public outage. Inspect the Cloudflare SSL mode and underlying
proxied DNS targets with provider access, diagnose Pages ACME authorization,
then require a renewed `approved` origin certificate and read back both origin
and edge HTTPS before closing that risk. A Cloudflare edge response alone
does not establish end-to-end TLS. A later readback met the certificate and
HTTPS read-back conditions: Edge Security Readback
[run 42243199710](https://github.com/szl-holdings/a11oy-net/actions/runs/42243199710)
(2026-11-06 UTC, exact main `e6dcbf95b8c0de94a87e9fa260d3d6da2d14f2c8`)
reported PASS for every control. Its contract passes the Pages control only
for `https_certificate.state=approved`, `https_enforced=true`, and at least
seven days of certificate validity, and passes the edge and Pages-origin TLS
controls only after hostname-verified handshakes. The readback does not
inspect the Cloudflare SSL mode or the proxied DNS targets; those still need
provider access. That is a point-in-time result, not a renewal guarantee.

Post-merge verification sequence:

1. Confirm the merged revision is the current protected `main` head and both
   required PR contexts passed for that exact reviewed head.
2. Re-read the Pages provider setting and require `build_type=workflow` for an
   Actions deployment. Investigate any changed setting before publication.
3. Confirm the merge-triggered **Link & Asset Check** build and deploy jobs
   succeeded for that protected-main revision. If a separate dispatch is
   needed, use `main` with `deploy=true`; a moved `main` is refused at final
   reauthorization.
4. Retain the successful workflow URL and deployed `page_url`, then read back
   `/health.json` and `/.well-known/szl-source.json`. Require both revisions to
   equal the deployed protected-main revision. Preserve the existing static
   `health.json` contract, including `signer=unavailable` and
   `probe_contract=STATIC_DOCUMENT`. The source witness must keep runtime
   readiness, uptime, and DSSE-LIVE status `UNAVAILABLE`; it does not turn a
   static source binding into a runtime claim.

Rollback is reviewable: revert a bad source revision through a normal
protected pull request, then verify the resulting Pages deployment and public
files against that known revision. A provider-setting change needs its own
current-state review; do not assume the earlier branch-deployment mode is
still configured. Do not hand-edit the committed `health.json` to impersonate
a deployment, and do not treat rollback reachability as runtime-health or
header-deployment evidence.

`_headers` is a versioned edge-security contract, not a live-header receipt. CI
recomputes every inline-script hash and rejects a weakened or incomplete
contract, but GitHub Pages does not apply this file. Its presence is therefore
not deployment evidence. **Edge Security Readback** runs after a successful
main deployment workflow, on a daily schedule, and on explicit dispatch. It
reauthorizes current `main`, requires GitHub to report that revision protected
and verified, compares the deployed source witness with that exact revision,
and evaluates Pages HTTPS enforcement, a hostname-verified TLS handshake,
authenticated DS and DNSKEY answers through independent validating resolvers,
and live response headers. It uploads a bounded point-in-time JSON receipt and
fails if any control is unavailable, stale, missing, or mismatched. A failing
run also writes each failed control's bounded errors to the job log, with one
annotation per failed control, so the cause is readable without the artifact.
An edge HTTP 402 carrying an x402 `PAYMENT-REQUIRED` header is reported as
`edge returned 402 (x402 paywall)`, and a Cloudflare managed challenge as
`edge returned 403 managed challenge`; both are edge refusals of the probe,
not observations of the origin. These
controls remain independent: a valid certificate cannot promote missing
DNSSEC, missing headers, a stale source witness, or disabled Pages HTTPS
enforcement to PASS. Update deployment-state evidence only after that exact
live readback succeeds.

Report vulnerabilities through the organization
[security policy](https://github.com/szl-holdings/.github/security/policy).
Do not include secrets or sensitive evidence in a public issue.

Apache-2.0 licensed. Copyright 2026 SZL Holdings.


<!-- AEGIS-KILLINCHU-CONSOLIDATION:v1 -->
## Aegis → Killinchu consolidation

`/aegis/` remains a static historical proof route. Aegis is not a separate current product authority: it is an assurance and portfolio capability plane inside [Killinchu](https://huggingface.co/spaces/SZLHOLDINGS/killinchu). Sentra / Defend, IMMUNE, Vessels / Maritime, and Counter-UAS / Airspace are internal capability planes. Runtime readiness is never inferred from this repository or from URL reachability.



## What this is NOT

- Not the interactive receipt verifier: `/verify` remains at `https://a-11-oy.com/verify` and is not cloned here.
- Not a receipt database: `/record/` is a canonical index of pointers, this repository has no receipt store, and live receipts stay on the product Space.
- Not proof of capability, safety, uptime, or deployed equivalence: a product link proves location and remains `NOT PROBED · UNKNOWN`, while URL reachability is `REACHABLE` only and never quality.
- Not an unbounded runtime claim: a schema-valid public Hub runtime stage is only a bounded, point-in-time `REPORTED` transport observation.
- Not an `/investor` route: investor review is `/diligence/#investors`.
