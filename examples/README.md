# Examples

Choose one integration path. You do not need to install all examples in a production app.

- Use the API directly when you want full request and rendering control.
- Use Basic JS when you want autocomplete behavior attached to your own input.
- Use the Full Widget when you want a ready-made browser field with bundled UI.

React is shown as a framework example of the Full Widget, not as a separate integration path.

All examples use placeholder keys. Replace `pf_pub_xxx` with a public browser key and allowlist the exact origin before using the hosted API from a browser.

The examples are intentionally country-neutral unless they are demonstrating country scope. Add `country` when your own form should bias toward one country, `countries` when your form should hard-allow only specific ISO country codes, and `countryMode: "filter"` only when results must stay inside one supplied country.

Use `geoBias: "country"` for requester-country ranking, `geoBias: "nearby"` for nearby ranking across nearby places, and `geoBias: "none"` for deterministic worldwide results.

Use `typePreset: "default"` for normal form-friendly city, municipality, island, state, province, and country results. Use `typePreset: "broad"` or explicit `types` when your form intentionally needs smaller locality/supporting layers such as towns, parishes, or regions.

Use `lang` to choose the display language. When localized names exist, the API localizes `name`, `label`, `country.name`, and `hierarchy[].name` together while keeping IDs, types, and codes stable.
