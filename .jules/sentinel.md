## 2025-05-22 - Dependency Conflict Challenge
**Vulnerability:** Transitive dependencies (serialize-javascript, fast-uri, etc.) with High/Critical vulnerabilities.
**Learning:** Standard `npm audit fix` fails in this repository due to peer dependency conflicts between `vite-plugin-pwa` and `vite` version 8.
**Prevention:** Use the `overrides` field in `package.json` to surgically update vulnerable transitive dependencies and run `npm install --legacy-peer-deps` to bypass resolution conflicts while maintaining a secure state.
