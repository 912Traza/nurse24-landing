## 2025-05-15 - [High] serialize-javascript RCE and DoS fix via npm overrides
**Vulnerability:** serialize-javascript <= 7.0.4 is vulnerable to Remote Code Execution (RCE) via RegExp.flags and Date.prototype.toISOString(), and CPU Exhaustion Denial of Service (DoS) via crafted array-like objects.
**Learning:** Even with modern tools, transitive dependencies (via @rollup/plugin-terser -> workbox-build -> vite-plugin-pwa) can introduce high-severity vulnerabilities that require explicit version overrides in package.json to resolve when direct updates are breaking or unavailable.
**Prevention:** Regularly run `npm audit` and use the `overrides` field in `package.json` to enforce secure versions of critical utility libraries across the dependency tree.

## 2025-05-15 - Content Security Policy for PWA Protection
**Vulnerability:** Missing Content Security Policy (CSP) leaves the application more susceptible to Cross-Site Scripting (XSS) and clickjacking attacks.
**Learning:** For a health-focused PWA handling sensitive data, a meta-tag based CSP is an essential layer of "Defense in Depth" that can be easily implemented to restrict script sources and prevent framing, even in environments where HTTP headers cannot be easily modified.
**Prevention:** Include a CSP meta tag in the `index.html` as part of the initial project setup for all sensitive SaaS applications.
