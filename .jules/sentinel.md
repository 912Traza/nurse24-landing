## 2026-05-30 - Dependency Remediation with Peer Conflict
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies (serialize-javascript, fast-uri, @babel/plugin-transform-modules-systemjs).
**Learning:** Standard `npm audit fix` fails in this repository due to a peer dependency conflict between `vite-plugin-pwa@1.2.0` and `vite@8.0.8`.
**Prevention:** Use the `overrides` field in `package.json` for surgical transitive updates and run `npm install --legacy-peer-deps` to bypass the peer conflict while maintaining security integrity.
