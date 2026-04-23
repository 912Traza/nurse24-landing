## 2026-04-23 - Remediated Transitive RCE/DoS in serialize-javascript

**Vulnerability:**
`serialize-javascript` versions <= 7.0.4 were vulnerable to Remote Code Execution (RCE) via `RegExp.flags` and `Date.prototype.toISOString()` (GHSA-5c6j-r48x-rmvq), and Denial of Service (DoS) via crafted array-like objects (GHSA-qj8w-gfj5-8c6v).

**Learning:**
Even with up-to-date direct dependencies (like `vite-plugin-pwa` 1.2.0), transitive dependencies can lag behind and introduce critical security gaps. The `overrides` field in `package.json` is a powerful mechanism to force secure versions of these sub-dependencies when direct updates are unavailable or introduce unwanted breaking changes.

**Prevention:**
Regularly run `npm audit` to identify vulnerabilities in the entire dependency tree. Use the `overrides` (npm) or `resolutions` (pnpm/yarn) field to pin secure versions of vulnerable transitive dependencies. Document these overrides to explain their security rationale.
