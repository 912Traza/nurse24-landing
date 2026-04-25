## 2025-04-25 - [HIGH] Fix RCE and DoS vulnerabilities in serialize-javascript
**Vulnerability:** CVE-2024-52562 (RCE via RegExp.flags and Date.prototype.toISOString()) and CVE-2024-52563 (DoS via crafted array-like objects) in serialize-javascript version 6.0.2.
**Learning:** Outdated dependencies in PWA plugins can pull in vulnerable transitive dependencies. Even if not directly used by application code, these can be exploited during the build process or if used by other tools.
**Prevention:** Regularly run `npm audit` and use the `overrides` field in `package.json` to force secure versions of critical transitive dependencies when upstream plugins are slow to update.
