# Sentinel Security Journal

This journal records critical security learnings, vulnerability patterns, and reusable security patterns for the Jules Health PWA project.

Entries follow the format:
## YYYY-MM-DD - [Title]
**Vulnerability:** [What you found]
**Learning:** [Why it existed]
**Prevention:** [How to avoid next time]

## 2025-05-15 - Remediating Transitive Vulnerabilities with Overrides
**Vulnerability:** Multiple high-priority vulnerabilities in deep dependencies (`fast-uri`, `serialize-javascript`, `postcss`, `@babel/plugin-transform-modules-systemjs`) that are not directly listed in `package.json`.
**Learning:** Standard `npm audit fix` often fails in this repository due to complex peer dependency conflicts (e.g., between `vite-plugin-pwa` and `vite`). Using the `overrides` field in `package.json` allows for surgical remediation of these vulnerabilities without forcing broad, potentially breaking upgrades to top-level dependencies.
**Prevention:** Regularly scan for transitive vulnerabilities and utilize the `overrides` field to pin secure versions. Always use `--legacy-peer-deps` during installation to navigate the specific dependency constraints of this PWA template.
