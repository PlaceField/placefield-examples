# ASP.NET Minimal API Backend Example

This example shows a small ASP.NET minimal API backend that calls the PlaceField autocomplete API with a secret server key.

Use this pattern when your .NET app should keep `pf_live_...` keys on the server and expose only your own backend route to browser or mobile clients.

## What It Does

- Serves a demo page from `wwwroot/index.html`.
- Exposes `GET /api/locations/autocomplete` from ASP.NET.
- Reads `PlaceField:SecretKey` from `appsettings.json`.
- Forwards only known PlaceField autocomplete query parameters.
- Sends the secret key with `Authorization: Bearer ...`.
- Passes through PlaceField JSON responses, status codes, `Retry-After`, and `X-PlaceField-Api-Version`.

## Run

Requires the .NET 10 SDK.

### Visual Studio

Open `PlaceField.AspNetMinimalApiExample.sln` in Visual Studio and click Start Debugging. The launch profile starts the app at:

```text
http://localhost:5187/
```

Without a real key, the page still opens and shows `Replace PlaceField:SecretKey in appsettings.json with a PlaceField secret server key.` when it tries the backend route. To test real PlaceField results, replace `pf_live_xxx` in `appsettings.json`.

### Terminal

PowerShell:

```powershell
cd examples/aspnet-minimal-api
dotnet run
```

Open:

```text
http://localhost:5187/
```

Command Prompt:

```bat
cd examples\aspnet-minimal-api
dotnet run
```

On macOS or Linux:

```bash
cd examples/aspnet-minimal-api
dotnet run
```

## Configuration

`appsettings.json` contains the PlaceField key placeholder and default endpoint:

```json
{
  "PlaceField": {
    "SecretKey": "pf_live_xxx",
    "AutocompleteUrl": "https://api.placefield.dev/v1/locations/autocomplete"
  }
}
```

You can override the endpoint with `PLACEFIELD_AUTOCOMPLETE_URL` when testing against a local PlaceField API.

## Production Notes

Do not send `pf_live_...` keys to browser JavaScript. This example keeps the key on the backend so it is never sent to the browser. In production apps, store real keys in a secret manager, deployment setting, or uncommitted local settings file rather than committing them to source control.

This example is same-origin by default: the browser page calls `/api/locations/autocomplete` on the same ASP.NET server. If your frontend is hosted on a different origin, add explicit CORS rules for your frontend origin rather than allowing every origin.

The backend validates `q` locally and lets PlaceField handle supported values for options such as `country`, `countries`, `geoBias`, `typePreset`, `types`, `lang`, and `limit`.
