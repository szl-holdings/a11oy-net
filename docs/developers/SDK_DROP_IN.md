# Agentic Mesh SDK roadmap

The proposed SDK would let an application check policy before a call and verify
a receipt afterward. The [SDK catalog](https://holdings.a-11-oy.com/docs-site/sdks/)
lists Agentic Mesh as a roadmap item. It provides no supported registry package
for JavaScript, Python, or Go.

For development from source, follow the catalog's project-specific guidance.
Check the selected revision for build instructions and tests before integrating
it. Avoid installing a similarly named package based on its name alone.

## What a release guide needs

- Record the exact package name, registry, version, artifact digest,
  source commit, and verifiable build provenance for each supported language.
- Test a clean installation and a successful call. Verify the receipt against
  the expected signer and reject a modified receipt.
- Show how the client handles a policy denial and an unavailable policy service.
  Confirm that a denied call never runs the protected operation.
