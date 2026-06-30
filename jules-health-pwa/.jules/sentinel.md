## 2026-06-30 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies, including RCE in `serialize-javascript` (GHSA-5c6j-r48x-rmvq), Path Traversal in `fast-uri` (GHSA-q3j6-qgpj-74h6), and Arbitrary File Read in `@babel/core` (GHSA-4x5r-pxfx-6jf8).
**Learning:** `npm audit fix` often fails to resolve transitive vulnerabilities due to peer dependency conflicts (especially with Vite 8). Forced manual `overrides` in `package.json` are necessary to ensure secure versions are used.
**Prevention:** Regularly scan for transitive vulnerabilities and use the `overrides` field to pin secure versions when top-level packages haven't yet updated their dependency ranges.
