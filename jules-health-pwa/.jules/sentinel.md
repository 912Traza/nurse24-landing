## 2025-05-14 - Fix RCE and DoS in serialize-javascript

**Vulnerability:** `serialize-javascript` <= 7.0.4 is vulnerable to Remote Code Execution (RCE) via RegExp.flags and Date.prototype.toISOString() (CVE-2024-52562), and Denial of Service (DoS) via crafted array-like objects (CVE-2024-52563).

**Learning:** Transitive dependencies can introduce high-severity vulnerabilities even if the top-level package is not directly used in the source code. In this case, `vite-plugin-pwa` depended on a vulnerable version of `workbox-build`, which in turn used `@rollup/plugin-terser` and `serialize-javascript`.

**Prevention:** Regularly run `npm audit` and use the `overrides` field in `package.json` to force secure versions of transitive dependencies when direct updates are not yet available or cause breaking changes in parent packages.
