## 2026-04-26 - Fix High Severity Vulnerabilities in Transitive Dependencies

**Vulnerability:**
- `serialize-javascript` (<=7.0.4) was vulnerable to Remote Code Execution (RCE) via `RegExp.flags` and `Date.prototype.toISOString()` (CVE-2024-52562), and CPU Exhaustion Denial of Service (DoS) (CVE-2024-52563).
- `postcss` (<8.5.10) was vulnerable to Cross-Site Scripting (XSS) via unescaped `</style>` in its CSS stringify output (CVE-2024-51080).

**Learning:** Transitive dependencies (dependencies of dependencies) can introduce critical vulnerabilities even if direct dependencies seem secure. `vite-plugin-pwa` was pulling in an older version of `workbox-build`, which in turn used an older `@rollup/plugin-terser` that depended on a vulnerable `serialize-javascript`.

**Prevention:** Regularly run `npm audit` and use the `overrides` (npm) or `resolutions` (yarn/pnpm) field in `package.json` to force-update transitive dependencies to secure versions when direct updates are not yet available from the parent package.
