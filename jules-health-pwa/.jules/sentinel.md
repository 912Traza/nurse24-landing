## 2026-06-20 - Transitive Dependency Hardening with Overrides
**Vulnerability:** High-severity RCE and DoS vulnerabilities in transitive dependencies (serialize-javascript, fast-uri, etc.) and peer dependency conflicts between Vite 8 and vite-plugin-pwa.
**Learning:** `npm audit fix` often fails in projects with strict peer dependency requirements (like Vite PWA plugins). Manual `overrides` in `package.json` provide a surgical way to force secure versions without breaking top-level compatibility.
**Prevention:** Use the `overrides` field in `package.json` for transitive dependencies and always document the security rationale (e.g., CVEs) using `//` prefixed keys to ensure maintainability and transparency during security audits.
