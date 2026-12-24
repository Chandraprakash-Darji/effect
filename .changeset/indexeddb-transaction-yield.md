---
"@effect/platform-browser": patch
---

Fix `IndexedDbQueryBuilder.withTransaction` failing when its effect forks or yields, and hanging when the transaction finishes before the effect.
