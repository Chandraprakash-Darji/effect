---
"effect": patch
---

Fix `PersistedQueue` never redelivering a failed element when `retrySchedule` dies. That retry now uses the default schedule and logs a warning.
