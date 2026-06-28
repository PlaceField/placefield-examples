# Examples

Choose one integration path. You do not need to install all examples in a production app.

- Use the API directly when you want full request and rendering control.
- Use a backend example when your server should keep a `pf_live_...` secret key and expose your own route to clients.
- Use Basic JS when you want autocomplete behavior attached to your own input.
- Use the Full Widget when you want a ready-made browser field with bundled UI.

React is shown as a TypeScript framework example of the Full Widget through the official `@placefield/widget` npm package, not as a separate integration path.

The root `index.html` can be published with GitHub Pages as an examples companion. It should stay example-oriented and link back to placefield.dev for the canonical API reference.

All examples use placeholder keys. Browser examples use `pf_pub_xxx`; replace it with a public browser key and allowlist the exact origin before using the hosted API from a browser. Backend examples use `pf_live_xxx`; replace it with a secret server key stored in server-side configuration.

The examples are intentionally country-neutral unless they are demonstrating country scope. Add `country` when your own workflow should bias toward one country, `countries` when your workflow should hard-allow only specific ISO country codes, and `countryMode: "filter"` only when results must stay inside one supplied country.

Use `geoBias: "country"` for requester-country ranking, `geoBias: "nearby"` for nearby ranking across nearby places, and `geoBias: "none"` for deterministic worldwide results.

Use `typePreset: "default"` for normal city, municipality, state, province, and country results. Use `typePreset: "broad"` or explicit `types` when your workflow intentionally needs smaller locality/supporting layers such as towns, parishes, islands, or regions.

Use `lang` to choose the display language. When localized names exist, the API localizes `name`, `label`, `country.name`, and `hierarchy[].name` together while keeping IDs, types, and codes stable.
