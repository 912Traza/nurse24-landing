# Sentinel Security Journal

## 2025-05-15 - Transitive Dependency Vulnerabilities in PWA Plugins
**Vulnerability:** `serialize-javascript` <= 7.0.4 had high-severity RCE and DoS vulnerabilities. It was a transitive dependency of `vite-plugin-pwa` via `workbox-build` and `@rollup/plugin-terser`.
**Learning:** Even with modern plugins like `vite-plugin-pwa`, deep transitive dependencies can introduce significant risks. `npm audit` is essential for discovery, but `overrides` in `package.json` provides a targeted fix without needing a full plugin update that might be breaking.
**Prevention:** Regularly run `npm audit` and use the `overrides` field to enforce secure versions of critical shared libraries across the dependency tree.

## 2025-05-15 - CSP Implementation in React SPAs
**Vulnerability:** Missing Content Security Policy (CSP).
**Learning:** Implementing a CSP in a React SPA requires balancing security with functionality. Using `'unsafe-inline'` for scripts/styles is often necessary when using certain CSS-in-JS or animation libraries (like Framer Motion), but it should be noted as a known compromise in the security posture.
**Prevention:** Start with a restrictive CSP and explicitly allow necessary sources. Monitor for CSP violations to tune the policy without breaking functionality.
