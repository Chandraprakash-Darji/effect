---
"effect": patch
---

Fix `WorkflowEngine.layerMemory` dying when a workflow is executed while another caller, possibly interrupted since, is still starting the same execution.
