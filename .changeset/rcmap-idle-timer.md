---
"effect": patch
---

Fix `RcMap` never releasing an idle resource whose last borrower returned it while the previous idle timer was stopping.
