## 2025-05-15 - [HIGH] Fix serialize-javascript vulnerability and add CSP
**Vulnerability:**
- `serialize-javascript` <= 7.0.4 is vulnerable to Remote Code Execution (RCE) via RegExp.flags and Date.prototype.toISOString(), and CPU Exhaustion Denial of Service (DoS).
- Missing Content Security Policy (CSP) header/meta tag, leaving the application vulnerable to XSS and injection attacks.

**Learning:**
- Transitive dependencies (via `vite-plugin-pwa` -> `workbox-build` -> `@rollup/plugin-terser`) can introduce high-severity vulnerabilities that are not directly visible in `package.json`.
- Modern PWAs require a strict CSP to ensure that service workers and scripts are loaded from trusted sources only.

**Prevention:**
- Regularly run `npm audit` to identify vulnerabilities in the entire dependency tree.
- Use the `overrides` field in `package.json` to enforce secure versions of transitive dependencies when direct updates are blocked by peer dependency constraints.
- Always implement a baseline CSP in the `index.html` for defense-in-depth.
