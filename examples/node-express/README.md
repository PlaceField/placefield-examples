# Node/Express Backend Example

This example shows a small Express backend that calls the PlaceField autocomplete API with a secret server key.

Use this pattern when your app should keep `pf_live_...` keys on the server and expose only your own backend route to browser or mobile clients.

## What It Does

- Serves a demo page from `public/index.html`.
- Exposes `GET /api/locations/autocomplete` from Express.
- Reads `placeField.secretKey` from `placefield.config.json`.
- Forwards only known PlaceField autocomplete query parameters.
- Sends the secret key with `Authorization: Bearer ...`.
- Passes through PlaceField JSON responses, status codes, `Retry-After`, and `X-PlaceField-Api-Version`.

## Run

Requires Node.js 18 or newer.

PowerShell:

```powershell
cd examples/node-express
npm install
npm run dev
```

Edit `placefield.config.json` and replace `pf_live_xxx` with a PlaceField secret server key when you want real PlaceField results.

Open:

```text
http://localhost:3000/
```

On macOS or Linux:

```bash
cd examples/node-express
npm install
npm run dev
```

## Configuration

```json
{
  "placeField": {
    "secretKey": "pf_live_xxx",
    "autocompleteUrl": "https://api.placefield.dev/v1/locations/autocomplete"
  },
  "server": {
    "port": 3000
  }
}
```

`autocompleteUrl` is optional. Override it when testing against a local PlaceField API.

## Production Notes

Do not send `pf_live_...` keys to browser JavaScript. This example keeps the key on the backend so it is never sent to the browser. In production apps, store real keys in a secret manager, deployment setting, or uncommitted local settings file rather than committing them to source control.

This example is same-origin by default: the browser page calls `/api/locations/autocomplete` on the same Express server. If your frontend is hosted on a different origin, add explicit CORS rules for your frontend origin rather than allowing every origin.

The backend validates `q` locally and lets PlaceField handle supported values for options such as `country`, `countries`, `geoBias`, `typePreset`, `types`, `lang`, and `limit`.
