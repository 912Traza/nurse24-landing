# Sentinel's Security Journal

## 2025-05-08 - High Severity Dependency Vulnerabilities Fixed
**Vulnerability:**
- `postcss` < 8.5.10: XSS via unescaped `</style>` in CSS stringify output.
- `serialize-javascript` <= 7.0.4: Remote Code Execution (RCE) via `RegExp.flags` and `Date.prototype.toISOString()`, and CPU Exhaustion Denial of Service (DoS).

**Learning:**
The project had outdated direct (`postcss`) and transitive (`serialize-javascript` via `workbox-build` -> `@rollup/plugin-terser`) dependencies. Transitive vulnerabilities are often overlooked but can pose significant risks.

**Prevention:**
- Regularly run `npm audit` to detect vulnerabilities.
- Use the `overrides` field in `package.json` to force-update vulnerable transitive dependencies when parent packages haven't released a fix yet.
- Keep build tools and plugins up to date.
