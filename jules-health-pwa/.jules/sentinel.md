## 2026-06-27 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies:
- `react-router` (Unauth RCE, DoS, CSRF) - GHSA-49rj-9fvp-4h2h, GHSA-8x6r-g9mw-2r78, GHSA-84g9-w2xq-vcv6
- `@babel/core` (Arbitrary File Read) - GHSA-4x5r-pxfx-6jf8
- `@babel/plugin-transform-modules-systemjs` (Arbitrary Code Gen) - GHSA-fv7c-fp4j-7gwp
- `serialize-javascript` (RCE, DoS) - GHSA-5c6j-r48x-rmvq, GHSA-qj8w-gfj5-8c6v
- `vite` (NTLMv2 hash disclosure, Bypassing `server.fs.deny`) - GHSA-v6wh-96g9-6wx3, GHSA-fx2h-pf6j-xcff
- `fast-uri` (Path Traversal, Host Confusion) - GHSA-q3j6-qgpj-74h6, GHSA-v39h-62p7-jpjc
- `brace-expansion` (DoS) - GHSA-jxxr-4gwj-5jf2
- `postcss` (XSS) - GHSA-qx2v-qp2m-jg93
- `js-yaml` (DoS) - GHSA-h67p-54hq-rp68

**Learning:** `npm audit fix` was blocked by peer dependency conflicts between `vite-plugin-pwa` (expecting Vite < 8) and newer Vite versions. Using `overrides` in `package.json` allows surgical patching of transitive dependencies when top-level packages cannot be easily upgraded or have strict peer constraints.

**Prevention:** Use `overrides` to force secure versions of deep dependencies. For `brace-expansion`, a nested override under `glob` was required to avoid breaking other packages that rely on older versions. Always use `--legacy-peer-deps` when working with Vite 8 and `vite-plugin-pwa` until the latter is updated.
