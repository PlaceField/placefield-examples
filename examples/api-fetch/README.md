# API Fetch Example

This example calls the PlaceField autocomplete API directly from browser JavaScript.

Use this path when you want to render your own autocomplete UI. In production, public browser keys must be restricted to exact allowed origins. Secret server keys must stay on your backend.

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
