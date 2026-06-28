# React Example Using Full Widget

This example shows a small React/Vite TypeScript app using the hosted PlaceField Full Widget through the official `@placefield/widget` npm package.

The npm package provides TypeScript-friendly loader helpers and loads the supported PlaceField CDN assets. This example does not package or redistribute the PlaceField widget source.

This example uses TypeScript because `@placefield/widget` ships first-class types. JavaScript projects can use the same imports and omit the type annotations.

The example uses `geoBias: "country"` for requester-country ranking. Use `geoBias: "nearby"` when nearby ranking matters across nearby places, or `geoBias: "none"` for deterministic worldwide ranking. Add `countries: ["US", "CA"]` only when your workflow should hard-allow specific countries; use `countryMode: "filter"` only with one `country`.

## Run

Use Node.js `20.19.0` or newer LTS-compatible versions supported by Vite.

```bash
npm install
npm run typecheck
npm run dev
```

Then open the local URL printed by Vite.

Replace `PLACEFIELD_KEY` in `src/App.tsx` with a public browser key and allowlist the local origin in Dashboard.
