## 2025-05-14 - Transitive Dependency Vulnerability Remediation
**Vulnerability:** Several high-severity vulnerabilities were identified in transitive dependencies, including:
- **serialize-javascript (<=7.0.4)**: RCE via RegExp.flags and CPU Exhaustion DoS.
- **fast-uri (<=3.1.1)**: Path traversal and host confusion.
- **@babel/plugin-transform-modules-systemjs (7.12.0 - 7.29.0)**: Arbitrary code generation.
- **brace-expansion (5.0.2 - 5.0.5)**: DoS.
- **postcss (<8.5.10)**: XSS via unescaped </style>.

**Learning:** Standard `npm audit fix` often fails to resolve transitive vulnerabilities in a Vite/React project due to peer dependency conflicts (e.g., between `vite-plugin-pwa` and newer `vite` versions). Using the `overrides` field in `package.json` is a more surgical and effective way to force secure versions without breaking top-level dependencies.

**Prevention:**
1. Regularly run `npm audit` and proactively update dependencies.
2. Use `overrides` in `package.json` for known transitive vulnerabilities that are not addressed by parent package updates.
3. Ensure ESLint is properly configured with `eslint-plugin-react` to avoid false positives on variables used in JSX, preventing developers from relaxing linting rules globally.
