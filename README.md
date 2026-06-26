# PlaceField Examples

Example integrations for [PlaceField](https://placefield.dev), a commercial location autocomplete API and JavaScript widget for city, administrative area, and country search in apps, backends, and forms.

PlaceField itself is not open source. This repository contains sample integration code only.

## What PlaceField Is

PlaceField helps production integrations and forms work with structured location data without turning city, region, and country search into a maps, address, routing, or POI workflow.

Autocomplete results can include:

- Stable PlaceField location ID
- Place type
- Display name and label
- Country
- Administrative hierarchy
- Coordinates when available

When you pass `lang`, PlaceField localizes the visible result surface together when names are available: `name`, `label`, `country.name`, and `hierarchy[].name`. Stable IDs, types, country codes, and hierarchy codes remain language-neutral.

PlaceField is not an address autocomplete, address validation, reverse geocoding, routing, map tile, or POI search product.

## Examples

| Example | Use When |
| --- | --- |
| [`examples/api-fetch`](examples/api-fetch) | You want to call the autocomplete API directly and render your own results. |
| [`examples/basic-js`](examples/basic-js) | You want PlaceField behavior attached to your own input and UI. |
| [`examples/full-widget`](examples/full-widget) | You want a ready-made autocomplete field with bundled UI. |
| [`examples/react-widget`](examples/react-widget) | You want a React/Vite example using the Full Widget. |

## Links

- Product: [placefield.dev](https://placefield.dev)
- Docs: [placefield.dev/docs](https://placefield.dev/docs)
- API reference: [placefield.dev/api](https://placefield.dev/api)
- Location autocomplete API overview: [placefield.dev/location-autocomplete-api](https://placefield.dev/location-autocomplete-api)
- Widget overview: [placefield.dev/location-autocomplete-widget](https://placefield.dev/location-autocomplete-widget)
- FAQ: [placefield.dev/faq](https://placefield.dev/faq)

## Keys And Origins

These examples use placeholder keys such as `pf_pub_xxx`.

To run them against the hosted PlaceField API:

1. Request or create a PlaceField public browser key.
2. Replace `pf_pub_xxx` with your public key.
3. Add the exact local or production origin in the PlaceField dashboard.

Public browser keys use the `pf_pub_` prefix and are sent from browser integrations. Secret server keys use the `pf_live_` prefix and must stay on your backend.

The examples are configured for worldwide integrations, except where an example explicitly demonstrates country scope. Add `country` when a workflow should bias toward one country, `countries` when a workflow should hard-allow only specific ISO country codes, and `countryMode: "filter"` only when results must stay inside one supplied country.

Use `geoBias: "country"` for requester-country ranking in browser widgets, `geoBias: "nearby"` when nearby ranking matters across nearby places, and `geoBias: "none"` when you need deterministic worldwide results.

The examples use `typePreset: "default"` for normal city, municipality, state, province, and country results. Use `typePreset: "broad"` or explicit `types` only when your workflow intentionally needs smaller locality/supporting layers such as towns, parishes, islands, or regions.

Use `lang` for display language selection. It affects the human-facing names returned in the result, including the label, country name, and hierarchy names.

Do not commit real API keys.

## Running Static Examples

For static examples, serve the repository over a local HTTP server with Node:

```bash
npx http-server . -p 8080
```

Then open:

- `http://localhost:8080/`
- `http://localhost:8080/examples/api-fetch/`
- `http://localhost:8080/examples/full-widget/`
- `http://localhost:8080/examples/basic-js/`

## License

The sample code in this repository is MIT licensed. PlaceField API and hosted widget usage require a PlaceField key and are governed by PlaceField commercial terms.
