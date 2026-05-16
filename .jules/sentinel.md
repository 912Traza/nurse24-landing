## 2026-05-16 - [HIGH] Multiple Dependency Vulnerabilities Remediated

**Vulnerability:** Multiple high and moderate severity vulnerabilities were identified in the project's dependencies:
- `serialize-javascript` (<=7.0.4): Vulnerable to RCE and DoS.
- `fast-uri` (<=3.1.1): Vulnerable to path traversal and host confusion.
- `@babel/plugin-transform-modules-systemjs` (7.12.0 - 7.29.0): Generates arbitrary code when compiling malicious input.
- `postcss` (<8.5.10): XSS via unescaped `</style>` tags.

**Learning:** Transitive dependencies can introduce significant security risks even if direct dependencies seem up to date. Direct updates in `devDependencies` (like `postcss`) and the use of the `overrides` field in `package.json` are effective ways to surgically patch these vulnerabilities without waiting for upstream maintainers to release new versions of top-level packages.

**Prevention:** Regularly run `npm audit` and proactively use `overrides` to pin transitive dependencies to secure versions. Maintain strict ESLint rules but ensure they don't block legitimate security-enhancing code patterns (e.g., using `IconComponent` to satisfy naming conventions).
