## 2026-06-14 - Transitive Dependency Hardening
**Vulnerability:** Several high-severity vulnerabilities in transitive dependencies (CVE-2024-43403 in `serialize-javascript`, CVE-2024-34140 in `fast-uri`, and ReDoS in `brace-expansion`).
**Learning:** Standard `npm audit fix` can be insufficient or too aggressive (e.g., forcing major version breaks) in projects with complex peer dependency constraints like Vite PWA. Surgical `overrides` in `package.json` allow for precise remediation without breaking top-level package compatibility.
**Prevention:** Regularly audit transitive dependencies and use the `overrides` field to pin secure versions of sub-dependencies that aren't being updated by their parent packages.
