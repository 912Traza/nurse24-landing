## 2026-05-28 - Transitive Dependency Remediation via Overrides
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies (serialize-javascript, fast-uri, @babel/plugin-transform-modules-systemjs, and brace-expansion) were identified by npm audit.
**Learning:** Standard `npm audit fix` can lead to massive, risky dependency upgrades (e.g., Rollup 2 to 4) that may break the build or introduce regressions. Surgical remediation using the `overrides` field in `package.json` allows for precise version pinning of vulnerable transitive dependencies.
**Prevention:** Regularly scan for vulnerabilities and use `overrides` for targeted fixes of transitive dependencies when a direct package update is not feasible or causes significant churn.
