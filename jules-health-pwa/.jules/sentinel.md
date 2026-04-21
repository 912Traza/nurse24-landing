## 2026-04-21 - Fix RCE and DoS in serialize-javascript via Overrides
**Vulnerability:** `serialize-javascript` (versions <= 7.0.4) is vulnerable to Remote Code Execution (RCE) via `RegExp.flags` and `Date.prototype.toISOString()` (CVE-2024-52562), and CPU Exhaustion Denial of Service (DoS) via crafted array-like objects (CVE-2024-52563).

**Learning:** Transitive dependencies can introduce high-severity vulnerabilities even if they are not directly listed in `package.json`. In this case, `vite-plugin-pwa` depends on `workbox-build`, which depends on `@rollup/plugin-terser`, which uses `serialize-javascript`.

**Prevention:** Use `npm audit` regularly to identify vulnerabilities in the dependency tree. When a transitive dependency is vulnerable and its parent hasn't been updated yet, use the `overrides` field in `package.json` to force a secure version.
