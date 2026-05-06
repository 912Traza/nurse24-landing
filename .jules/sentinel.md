# Sentinel Journal 🛡️

## 2025-05-13 - Transitive Vulnerability Mitigation via npm Overrides
**Vulnerability:** Transitive dependencies like `serialize-javascript` (used by `@rollup/plugin-terser` and `workbox-build`) were vulnerable to RCE (CVE-2024-52562, CVE-2024-52563) and DoS (CVE-2024-52563).
**Learning:** Top-level package updates don't always resolve transitive dependency vulnerabilities if the intermediary packages haven't updated their version ranges. `npm audit fix` may not always work or might suggest breaking changes.
**Prevention:** Use the `overrides` field in `package.json` to surgically update specific transitive dependencies to secure versions without needing to wait for intermediary package updates or performing risky major version bumps of top-level plugins.
