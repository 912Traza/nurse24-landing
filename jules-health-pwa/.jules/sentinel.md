## 2025-05-15 - Transitive Dependency Vulnerability Fix in serialize-javascript

**Vulnerability:** CVE-2024-52562 (RCE via RegExp.flags) and CVE-2024-52563 (DoS via crafted array-like objects) in `serialize-javascript` <= 7.0.4.

**Learning:** Transitive dependencies can introduce critical vulnerabilities even when direct dependencies are kept up-to-date. In this case, `vite-plugin-pwa` @ 1.2.0 (latest) depends on `workbox-build`, which eventually pulls in a vulnerable version of `serialize-javascript`.

**Prevention:** Regularly run `npm audit` and use the `overrides` (or `resolutions` for yarn/pnpm) field in `package.json` to force secure versions of transitive dependencies when direct updates are not yet available from the maintainers.
