---
"effect": patch
---

Fix `PersistedQueue` SQL stores failing to release an element, and delivering it again, when `retrySchedule` returns an infinite delay.
