## 2025-05-15 - Transitive Dependency Security Patching
**Vulnerability:** CVE-2024-52562 (RCE) and CVE-2024-52563 (DoS) in `serialize-javascript`, and CVE-2024-51080 (XSS) in `postcss`.
**Learning:** Standard `npm audit fix` would have triggered a major version bump of `vite-plugin-pwa` (a breaking change). Using the `overrides` field in `package.json` allowed for a surgical update of the vulnerable transitive dependency `serialize-javascript` to version 7.x without breaking top-level plugins.
**Prevention:** Regularly audit dependencies and prioritize `overrides` for transitive vulnerabilities to maintain stability while ensuring security.
