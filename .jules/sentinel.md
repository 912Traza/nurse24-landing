## 2025-05-15 - Transitive Dependency Vulnerabilities in PWA Stack
**Vulnerability:** Multiple high-severity vulnerabilities were identified via npm audit, including RCE in serialize-javascript, path traversal in fast-uri, and arbitrary code execution in @babel/plugin-transform-modules-systemjs.
**Learning:** Standard 'npm audit fix' failed due to peer dependency conflicts between vite-plugin-pwa and vite 8. The project requires --legacy-peer-deps for installation, which complicates automated patching.
**Prevention:** Use the 'overrides' field in package.json to surgically update transitive dependencies that are not directly managed by the project but are pulled in by core plugins like vite-plugin-pwa.
