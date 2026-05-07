# Sentinel Journal

## 2025-05-15 - Transitive Dependency Vulnerabilities in PWA Tooling
**Vulnerability:** `serialize-javascript` (versions <= 7.0.4) was found to be vulnerable to Remote Code Execution (RCE) and Denial of Service (DoS). It was brought in as a transitive dependency through `vite-plugin-pwa` -> `workbox-build` -> `@rollup/plugin-terser`.
**Learning:** Even with modern build tools like Vite 8, security vulnerabilities can persist in deep dependency trees. `npm audit` correctly identified the risk, but standard `npm install` didn't resolve it because the top-level plugin was locked to an older version of its dependencies.
**Prevention:** Regularly use the `overrides` (npm) or `resolutions` (yarn/pnpm) field in `package.json` to surgically upgrade critical transitive dependencies without waiting for maintainers of top-level packages to release updates.
