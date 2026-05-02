## 2026-05-02 - Transitive Vulnerability Management via npm Overrides
**Vulnerability:** Moderate (XSS in `postcss`) and High (RCE/DoS in `serialize-javascript`) severity vulnerabilities in dependencies.
**Learning:** Forcing secure versions of transitive dependencies using the `overrides` field in `package.json` is a precise way to fix vulnerabilities without forcing potentially breaking updates on top-level plugins (like `vite-plugin-pwa`). However, `npm install` will fail with `EOVERRIDE` if non-standard keys (like comments starting with `//`) are placed inside the `overrides` object.
**Prevention:** Always place security rationale comments in a top-level `//` key in `package.json` rather than inside the `overrides` or `dependencies` objects to maintain compatibility with the npm CLI.
