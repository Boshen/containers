---
'@cloudflare/containers': patch
---

Use full file names in the package's internal imports, such as `./lib/container.js`, as Node.js module resolution requires. The package still needs the Workers runtime, because it imports `cloudflare:workers`.
