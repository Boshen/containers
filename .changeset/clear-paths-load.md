---
'@cloudflare/containers': patch
---

Use full file names in the package's internal imports, such as `./lib/container.js`, so tools that follow Node.js module resolution can load it.
