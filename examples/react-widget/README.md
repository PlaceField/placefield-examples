# React Example Using Full Widget

This example shows a small React/Vite app using the hosted PlaceField Full Widget.

The widget is loaded from the PlaceField CDN. This example does not package or redistribute the PlaceField widget source.

The example uses `geoBias: "country"` for requester-country ranking. Use `geoBias: "nearby"` when nearby ranking matters across nearby places, or `geoBias: "none"` for deterministic worldwide ranking. Add `countries: ["US", "CA"]` only when your workflow should hard-allow specific countries; use `countryMode: "filter"` only with one `country`.

## Run

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

Replace `pf_pub_xxx` in `src/App.jsx` with a public browser key and allowlist the local origin in Dashboard.
