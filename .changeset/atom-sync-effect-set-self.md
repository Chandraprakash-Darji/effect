---
"effect": patch
---

Fix effect atoms losing their result when the effect calls `get.setSelf` and then completes synchronously.
