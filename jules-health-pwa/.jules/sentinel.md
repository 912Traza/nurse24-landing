## 2026-06-23 - Transitive Dependency Hardening
**Vulnerability:** Several high-severity vulnerabilities were identified in the project's dependency tree, including:
- `react-router` / `react-router-dom`: Remote Code Execution (RCE), Denial of Service (DoS), and Cross-Site Request Forgery (CSRF).
- `vite`: NTLMv2 hash disclosure and `server.fs.deny` bypass.
- `serialize-javascript`: RCE and DoS.
- `fast-uri`: Path traversal and host confusion.
- `postcss`: XSS via unescaped `</style>` tags.
- `js-yaml`: DoS in merge key handling.
- `brace-expansion`: DoS through large numeric ranges.

**Learning:** `npm audit fix` was unable to resolve these vulnerabilities due to complex peer dependency conflicts, particularly between `vite` (v8) and `vite-plugin-pwa` (v1.2.0). Direct manual updates and the use of the `overrides` field in `package.json` were necessary to surgically enforce secure versions.

**Prevention:** Use `npm audit` regularly to identify vulnerabilities. When automated fixes fail due to peer conflicts, use `overrides` to pin secure versions of transitive dependencies. Always verify that these overrides do not break the build or essential functionality, and document the rationale for pinning specific versions.
