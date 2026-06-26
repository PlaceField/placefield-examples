# Contributing

Thanks for helping improve the PlaceField examples.

PlaceField is a commercial product. This repository contains sample integration code only.

## Example Scope

Keep examples small, runnable, and focused on one integration path.

Official integration paths should appear in this order:

1. API
2. Basic JS
3. Full Widget

Framework examples, such as React, should be described as examples of one of those paths. For example, use "React example using Full Widget" rather than treating React as a separate integration path.

## Product Scope

Example copy must match the real PlaceField product:

- PlaceField is one location autocomplete API and browser widget system.
- PlaceField is for city, administrative area, and country search in apps, backends, and forms.
- PlaceField can return coordinates when available.
- `lang` is a display-language preference for visible names. When localized names exist, `name`, `label`, `country.name`, and `hierarchy[].name` localize together while stable IDs, types, and codes stay unchanged.
- PlaceField is not address autocomplete, address validation, reverse geocoding, routing, map tiles, map UI, or POI/business search.
- City autocomplete, region autocomplete, and country autocomplete are use cases and result layers of the same API, not separate APIs.

## Worldwide Defaults

PlaceField public material targets worldwide developers.

Default examples should:

- Use globally recognizable queries such as `paris`.
- Omit `country` unless the example is specifically about country biasing or filtering.
- Use `geoBias=none` for deterministic worldwide API examples.
- Use `geoBias: "country"` for browser widget examples when demonstrating the normal production default.
- Mention `geoBias: "nearby"` when an example or note is about nearby ranking, including nearby cross-border results.
- Use `countries` for multi-country allowlists. Use `countryMode=filter` only with a single `country`.
- Use `typePreset: "default"` for normal city, municipality, state, province, and country examples. Use `broad` or explicit `types` only when the example intentionally needs smaller locality/supporting layers such as towns, parishes, islands, or regions.

Avoid defaulting examples to any specific country unless that is the point of the example.

## Keys And Secrets

- Never commit real API keys.
- Use `pf_pub_xxx` as the public browser key placeholder.
- Never expose `pf_live_` secret keys in browser examples.
- If a server-side example is added later, read secret keys from environment variables and keep them server-side.

## Before Opening A Pull Request

Check:

- No real API keys, tokens, personal emails, or local paths are included.
- Examples still run from the documented commands.
- React/Vite examples build with `npm run build`.
- Copy stays aligned with the current PlaceField API and product scope.
- Links point to current PlaceField docs and product pages.
