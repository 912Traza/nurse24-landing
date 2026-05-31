# Sentinel Journal - Jules Health PWA Security

## 2025-05-22 - Transitive Dependency Vulnerabilities in Vite/PWA Stack
**Vulnerability:** High-severity vulnerabilities (RCE, Path Traversal, DoS) in transitive dependencies like `serialize-javascript`, `fast-uri`, and `brace-expansion`.
**Learning:** Standard `npm audit fix` can fail in this environment due to strict peer dependency requirements between `vite-plugin-pwa` and `vite`, necessitating manual intervention.
**Prevention:** Use the `overrides` field in `package.json` to surgically target and update vulnerable transitive dependencies while maintaining compatibility with the core build stack.
