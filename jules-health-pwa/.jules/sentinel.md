## 2025-05-15 - High-severity RCE and DoS in serialize-javascript

**Vulnerability:** `serialize-javascript` versions <= 7.0.4 are vulnerable to Remote Code Execution (RCE) via RegExp.flags and Date.prototype.toISOString() (CVE-2024-52562) and CPU Exhaustion Denial of Service (DoS) via crafted array-like objects (CVE-2024-52563). These were introduced as transitive dependencies via `vite-plugin-pwa`.

**Learning:** Security vulnerabilities often hide deep in the dependency tree (transitive dependencies). In this case, `vite-plugin-pwa` depended on `workbox-build`, which depended on `@rollup/plugin-terser`, which finally depended on the vulnerable `serialize-javascript`.

**Prevention:** Regularly execute `npm audit` to identify vulnerabilities in the full dependency tree. Use the `overrides` field in `package.json` to enforce secure versions of transitive dependencies when direct parent packages have not yet updated their requirements.
