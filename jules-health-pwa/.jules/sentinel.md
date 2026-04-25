# Sentinel Security Journal

## 2025-05-15 - Transitive Dependency Vulnerability Resolution
**Vulnerability:** Remote Code Execution (RCE), Denial of Service (DoS), and Cross-Site Scripting (XSS) in transitive dependencies `serialize-javascript` and `postcss`.
**Learning:** Even if direct dependencies are secure, the deep supply chain can introduce critical risks. `npm audit` is a vital tool for surfacing these.
**Prevention:** Regularly run `npm audit` and use the `overrides` field in `package.json` to enforce secure versions of transitive dependencies without waiting for parent packages to update.
