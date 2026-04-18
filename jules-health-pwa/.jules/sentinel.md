# Sentinel Journal

## 2025-05-22 - [CVE-2024-52562/CVE-2024-52563] Fix serialize-javascript vulnerability
**Vulnerability:** High-severity vulnerabilities in `serialize-javascript` <= 7.0.4 allowing RCE via RegExp.flags and Date.prototype.toISOString(), and DoS via crafted array-like objects.
**Learning:** Transitive dependencies can introduce critical vulnerabilities even if not directly used in the source code. In this case, `vite-plugin-pwa` depended on a vulnerable version through `@rollup/plugin-terser`.
**Prevention:** Use the `overrides` field in `package.json` to enforce secure versions of transitive dependencies when direct updates to parent packages are not feasible or introduce breaking changes.
