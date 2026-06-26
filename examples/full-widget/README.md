# Full Widget Example

This example uses the hosted PlaceField Full Widget bundle.

Use this path when you want a ready-made location autocomplete field with bundled CSS and optional fullscreen mobile search.

The example uses `geoBias: "country"` for requester-country ranking. Use `geoBias: "nearby"` when nearby ranking matters across nearby places, or `geoBias: "none"` for deterministic worldwide ranking. Add `countries: ["US", "CA"]` only when your workflow should hard-allow specific countries; use `countryMode: "filter"` only with one `country`.

## Run

From the repository root:

```bash
npx http-server . -p 8080
```

Open:

```text
http://localhost:8080/examples/full-widget/
```

Replace `pf_pub_xxx` in `index.html` with a public browser key and allowlist the local origin in Dashboard.
