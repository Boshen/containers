---
'@cloudflare/containers': patch
---

Fix an unhandled promise rejection in `containerFetch` when a proxied response body fails partway through, for example when the container disconnects or the client cancels.
