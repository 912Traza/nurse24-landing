## 2026-04-15 - Content Security Policy Implementation via Meta Tag
**Vulnerability:** Potential for XSS and data injection attacks due to lack of Content Security Policy.
**Learning:** CSP `frame-ancestors` directive is not supported in `<meta>` tags and must be sent via HTTP headers. Also, when implementing CSP, care must be taken with `connect-src` to not break external API calls, although this app currently appears to have none.
**Prevention:** Always verify CSP directive compatibility with the delivery method (Meta tag vs Header) and audit network requests before tightening `connect-src`.
