## 2025-05-14 - Dependency Vulnerability Remediation with Peer Conflicts
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies (serialize-javascript, fast-uri, @babel/plugin-transform-modules-systemjs).
**Learning:** Standard `npm audit fix` fails in this repository due to peer dependency conflicts between `vite-plugin-pwa@1.2.0` and `vite@8.0.8`. Using `npm audit fix --force` would likely break the PWA plugin.
**Prevention:** Use the `overrides` field in `package.json` to surgically update transitive dependencies and run `npm install --legacy-peer-deps` to bypass the peer dependency resolution issues without compromising the build stability.
