---
"effect": patch
---

Fix the multipart parser hanging on Bun, Deno and other runtimes without `Buffer` when the boundary has 252 or more characters.
