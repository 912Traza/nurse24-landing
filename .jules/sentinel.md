## 2025-05-18 - Remediation of Transitive Vulnerabilities via npm Overrides

**Vulnerability:** Multiple high-severity vulnerabilities were identified in transitive dependencies:
- `serialize-javascript` (<=7.0.4): RCE via RegExp.flags and CPU Exhaustion DoS.
- `fast-uri` (<=3.1.1): Path traversal and Host confusion.
- `@babel/plugin-transform-modules-systemjs` (7.12.0 - 7.29.0): Arbitrary code generation.
- `postcss` (<8.5.10): XSS via unescaped `</style>` tags.

**Learning:** Standard `npm audit fix` failed due to peer dependency conflicts between `vite-plugin-pwa` and `vite` v8. The project uses the latest Vite version, while some PWA plugins have stricter (yet often compatible) peer ranges.

**Prevention:** Use the `overrides` field in `package.json` to surgically update transitive dependencies when a top-level package cannot be easily updated or when peer dependency conflicts prevent standard auditing. Always use `--legacy-peer-deps` during installation if using Vite 8 with plugins that haven't yet updated their peer dependency declarations.
