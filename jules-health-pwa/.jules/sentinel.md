## 2026-04-29 - Dependency Vulnerability Resolution (RCE & XSS)

**Vulnerability:**
- `serialize-javascript` (<= 7.0.4) was vulnerable to Remote Code Execution (RCE) via `RegExp.flags` and `Date.prototype.toISOString()`, and CPU Exhaustion Denial of Service (DoS).
- `postcss` (< 8.5.10) was vulnerable to Cross-Site Scripting (XSS) due to unescaped `</style>` tags in its CSS stringify output.

**Learning:**
The project uses `vite-plugin-pwa`, which depends on `workbox-build`, which in turn depends on an older version of `@rollup/plugin-terser` that uses the vulnerable `serialize-javascript`. Direct updates to `vite-plugin-pwa` were causing peer dependency conflicts with Vite 8.

**Prevention:**
Used the `overrides` field in `package.json` to force the resolution of transitive dependencies to secure versions without requiring a breaking upgrade of the top-level plugin. Regularly running `npm audit` and monitoring security advisories for build-time tools is essential for maintaining SaaS security posture.
