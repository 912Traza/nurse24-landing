# Sentinel Journal

## 2025-05-14 - Peer Dependency Conflicts Blocking Security Audits
**Vulnerability:** Multiple high-severity vulnerabilities (RCE in `serialize-javascript`, path traversal in `fast-uri`) were found in transitive dependencies.
**Learning:** Standard security remediation tools like `npm audit fix` fail in this repository due to strict ERESOLVE peer dependency conflicts between `vite-plugin-pwa@1.2.0` and `vite@8.0.8`. This prevents automated patching of critical vulnerabilities.
**Prevention:** Use the `overrides` field in `package.json` to surgically upgrade vulnerable transitive dependencies while using `--legacy-peer-deps` during installation to bypass the versioning conflicts of the PWA plugin.
