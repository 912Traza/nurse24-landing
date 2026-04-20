# Sentinel Security Journal

This journal records critical security learnings, unique vulnerability patterns, and rejected security changes for the Jules Health PWA project.

---

## 2026-04-20 - [HIGH] Transitive Dependency Vulnerability in serialize-javascript
**Vulnerability:** Remote Code Execution (RCE) via RegExp.flags (CVE-2024-52562) and Denial of Service (DoS) via crafted array-like objects (CVE-2024-52563) in serialize-javascript <= 7.0.4.
**Learning:** Even if primary dependencies are secure, deep transitive dependencies (like those from vite-plugin-pwa -> workbox-build -> @rollup/plugin-terser) can introduce high-severity risks that standard updates might miss if they involve breaking major version changes.
**Prevention:** Regularly run `npm audit` and use the `overrides` field in `package.json` to force-patch critical transitive vulnerabilities when direct updates to the parent package are not yet available or cause unwanted breaking changes.
