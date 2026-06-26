# API Fetch Example

This example calls the PlaceField autocomplete API directly from browser JavaScript.

Use this path when you want to render your own autocomplete UI or adapt the request shape for application code. In production, public browser keys must be restricted to exact allowed origins. Secret server keys must stay on your backend.

The example includes a language selector. The selected `lang` localizes the visible result surface when names are available: `name`, `label`, `country.name`, and `hierarchy[].name`.

This example uses `geoBias=none` so API responses stay deterministic while you test rendering. It also includes a US/Canada scope option that sends `countries=US,CA`, which is a hard ISO country-code allowlist. Use `country` for a single-country ranking bias, `countryMode=filter` only when results must stay inside one supplied country, or `geoBias=nearby` for nearby ranking in production workflows that benefit from geographic context.

## Run

From the repository root:

```bash
npx http-server . -p 8080
```

Open:

```text
http://localhost:8080/examples/api-fetch/
```

Replace `pf_pub_xxx` in `index.html` with a public browser key and allowlist the local origin in Dashboard.
