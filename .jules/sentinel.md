## 2025-05-22 - Dependency Vulnerability Remediation via Overrides
**Vulnerability:** Multiple high and moderate severity vulnerabilities in transitive dependencies, including RCE in `serialize-javascript`, path traversal in `fast-uri`, and XSS in `postcss`.
**Learning:** Standard `npm audit fix` can fail or be ineffective when vulnerabilities exist in deep transitive dependencies or when peer dependency conflicts (like those between `vite-plugin-pwa` and `vite`) prevent automated updates.
**Prevention:** Use the `overrides` field in `package.json` to force specific, secure versions of transitive dependencies. Always verify these overrides with `npm audit` and full build/lint cycles to ensure compatibility.
