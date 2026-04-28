## 2025-05-14 - Dependency Vulnerability Remediation
**Vulnerability:** CVE-2024-52562/3 (RCE/DoS in serialize-javascript) and CVE-2024-51080 (XSS in postcss).
**Learning:** Transitive dependencies can introduce high-severity vulnerabilities that `npm audit` might not fix automatically if they involve breaking changes or complex dependency chains.
**Prevention:** Regularly run `npm audit` and use the `overrides` field in `package.json` to force-update transitive dependencies to secure versions when direct updates are blocked by other constraints.
