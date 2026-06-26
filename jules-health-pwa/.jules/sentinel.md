## 2026-06-25 - React Router RCE Remediation
**Vulnerability:** React Router (via vendored turbo-stream) was vulnerable to Remote Code Execution (RCE) via TYPE_ERROR deserialization (GHSA-49rj-9fvp-4h2h). It was also vulnerable to DoS (GHSA-8x6r-g9mw-2r78) and CSRF (GHSA-84g9-w2xq-vcv6).
**Learning:** Even widely used routing libraries can have critical vulnerabilities in their transitive or vendored dependencies. Vendored dependencies like `turbo-stream` in `react-router` can bypass traditional dependency scanning if not specifically tracked.
**Prevention:** Regularly audit dependencies using `npm audit` and stay updated with security advisories. Specifically for React Router, ensure versions >= 7.16.0 are used to mitigate these high-severity risks.
