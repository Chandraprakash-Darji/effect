---
"effect": patch
---

Fix `Cookies.makeCookie`, `Cookies.set` and `HttpServerResponse.setCookie` throwing a `URIError` instead of failing with a `CookiesError` when the value has an unpaired surrogate.
