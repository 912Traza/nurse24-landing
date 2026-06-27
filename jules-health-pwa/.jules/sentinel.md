# 🛡️ Sentinel Security Journal - Jules Health PWA

## 2025-05-15 - Transitive Dependency Hardening

**Vulnerability:**
Multiple high-severity vulnerabilities were identified via `npm audit`:
- **React Router (RCE/DoS/CSRF):** GHSA-49rj-9fvp-4h2h, GHSA-8x6r-g9mw-2r78, GHSA-84g9-w2xq-vcv6.
- **Serialize JavaScript (RCE):** GHSA-5c6j-r48x-rmvq, GHSA-qj8w-gfj5-8c6v.
- **Vite (NTLM Disclosure/FS Bypass):** GHSA-v6wh-96g9-6wx3, GHSA-fx2h-pf6j-xcff.
- **Fast-URI (Path Traversal):** GHSA-q3j6-qgpj-74h6, GHSA-v39h-62p7-jpjc.
- **Babel (Arbitrary File Read/Code Gen):** GHSA-4x5r-pxfx-6jf8, GHSA-fv7c-fp4j-7gwp.

**Learning:**
Standard `npm audit fix` is insufficient when major version boundaries are crossed (e.g., Vite 8) or when peer dependency conflicts exist (e.g., `vite-plugin-pwa` requiring `vite < 8`). Manual `overrides` are necessary to surgically patch transitive dependencies without breaking top-level compatibility.

**Prevention:**
Enforce secure versions using the `overrides` field in `package.json`. Always use `--legacy-peer-deps` during installation to manage conflicts between modern framework versions and PWA plugins.
