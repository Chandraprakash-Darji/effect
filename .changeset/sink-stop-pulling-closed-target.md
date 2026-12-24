---
"effect": patch
---

Fix `Sink.fromQueue`, `Sink.fromPubSub`, `runIntoPubSub`, `toPubSub` and `toPubSubTake` continuing to pull their source after the queue or `PubSub` was ended or shut down. `Channel.runIntoPubSubArray` now succeeds with `void`, like `Channel.runIntoPubSub`, instead of the done value of the channel.
