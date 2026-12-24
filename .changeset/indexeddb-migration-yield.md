---
"@effect/platform-browser": patch
---

Fix `IndexedDbDatabase` migrations failing with a closed upgrade transaction when they fork, run concurrently or yield.
