---
"effect": patch
---

Fix `Random.nextInt` never returning an even integer. About half of the `Random.nextInt` values that a given seed produces are now one higher.
