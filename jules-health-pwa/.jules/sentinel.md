# Sentinel Security Journal

## 2025-04-21 - Dependency Override for Vulnerable Transitive Dependency
**Vulnerability:** `serialize-javascript` (<= 7.0.4) was found to be vulnerable to Remote Code Execution (RCE) via RegExp.flags and Date.prototype.toISOString() (CVE-2024-52562), as well as CPU Exhaustion Denial of Service (DoS) (CVE-2024-52563).
**Learning:** This vulnerability was introduced transitively via `vite-plugin-pwa` -> `workbox-build` -> `@rollup/plugin-terser`. Even if the top-level dependency seems up to date, deep transitive dependencies can still harbor high-severity risks.
**Prevention:** Regularly run `npm audit` and use the `overrides` field in `package.json` to force secure versions of transitive dependencies when the parent packages haven't yet updated their requirements.
