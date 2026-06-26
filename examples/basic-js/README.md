# Basic JS Example

This example uses `PlaceField.attach(...)`.

Use this path when you want PlaceField autocomplete behavior attached to your own input and surrounding UI.

The example uses `geoBias: "country"` for requester-country ranking. Use `geoBias: "nearby"` when nearby ranking matters across nearby places, or `geoBias: "none"` for deterministic worldwide ranking. Add `countries: ["US", "CA"]` only when your workflow should hard-allow specific countries; use `countryMode: "filter"` only with one `country`.

## Run

From the repository root:

```bash
npx http-server . -p 8080
```

Open:

```text
http://localhost:8080/examples/basic-js/
```

Replace `pf_pub_xxx` in `index.html` with a public browser key and allowlist the local origin in Dashboard.
