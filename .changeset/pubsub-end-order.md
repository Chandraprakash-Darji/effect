---
"effect": patch
---

Fix `PubSub.end` delivering the final message before one already published when a subscriber ends the `PubSub` as soon as it receives a message.
