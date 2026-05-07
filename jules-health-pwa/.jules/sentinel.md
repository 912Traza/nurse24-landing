## 2025-05-15 - Dependency Vulnerabilities in CSS and Serialization

**Vulnerability:**
1. `postcss` (< 8.5.10) was vulnerable to Cross-Site Scripting (XSS) via unescaped `</style>` tags in its CSS Stringify output (CVE-2024-51080).
2. `serialize-javascript` (<= 7.0.4) contained vulnerabilities for Remote Code Execution (RCE) via `RegExp.flags` and `Date.prototype.toISOString()`, as well as a Denial of Service (DoS) vulnerability via crafted array-like objects (CVE-2024-52562, CVE-2024-52563).

**Learning:**
Transitive dependencies (like those used by `vite-plugin-pwa` which pulled in `workbox-build` -> `@rollup/plugin-terser` -> `serialize-javascript`) can introduce high-severity risks even if the top-level package seems secure. Standard `npm audit fix` might not always reach deep enough or might suggest breaking changes; using `overrides` in `package.json` allows for surgical updates of these nested dependencies.

**Prevention:**
Regularly run `npm audit` and utilize the `overrides` field in `package.json` to force secure versions of transitive dependencies when direct updates to the parent packages are not yet available or cause peer dependency conflicts.
