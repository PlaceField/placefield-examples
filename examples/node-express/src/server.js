import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_AUTOCOMPLETE_URL = "https://api.placefield.dev/v1/locations/autocomplete";
const FORWARDED_QUERY_PARAMETERS = [
  "q",
  "country",
  "countries",
  "countryMode",
  "typePreset",
  "types",
  "lang",
  "geoBias",
  "limit"
];

const app = express();
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const configPath = path.join(currentDirectory, "../placefield.config.json");
const config = readConfig(configPath);
const port = Number.parseInt(String(config.server?.port ?? "3000"), 10);

app.use(express.static(path.join(currentDirectory, "../public")));

app.get("/api/locations/autocomplete", async (request, response) => {
  const secretKey = config.placeField?.secretKey;
  if (!secretKey || secretKey === "pf_live_xxx") {
    return response.status(500).json({
      error: "placefield_key_not_configured",
      message: "Replace placeField.secretKey in placefield.config.json with a PlaceField secret server key."
    });
  }

  const query = readSingleQueryValue(request.query, "q");
  if (query.length < 1 || query.length > 120) {
    return response.status(400).json({
      error: "invalid_query",
      message: "Query must be between 1 and 120 characters."
    });
  }

  const upstreamUrl = buildAutocompleteUrl(request.query);
  const abortController = new AbortController();
  const timeout = setTimeout(() => abortController.abort(), 5000);

  try {
    const upstreamResponse = await fetch(upstreamUrl, {
      headers: {
        "Accept": "application/json",
        "Authorization": `Bearer ${secretKey}`
      },
      signal: abortController.signal
    });

    copyHeader(upstreamResponse, response, "retry-after", "Retry-After");
    copyHeader(upstreamResponse, response, "x-placefield-api-version", "X-PlaceField-Api-Version");

    const contentType = upstreamResponse.headers.get("content-type") ?? "application/json";
    const body = await upstreamResponse.text();

    return response
      .status(upstreamResponse.status)
      .set("Content-Type", contentType)
      .send(body);
  } catch (error) {
    if (error.name === "AbortError") {
      return response.status(504).json({
        error: "placefield_timeout",
        message: "The PlaceField request timed out."
      });
    }

    console.error("PlaceField upstream request failed", error);
    return response.status(502).json({
      error: "placefield_upstream_error",
      message: "The PlaceField request could not be completed."
    });
  } finally {
    clearTimeout(timeout);
  }
});

app.listen(port, () => {
  console.log(`PlaceField Node/Express example listening at http://localhost:${port}`);
});

function buildAutocompleteUrl(queryValues) {
  const url = new URL(config.placeField?.autocompleteUrl || DEFAULT_AUTOCOMPLETE_URL);

  for (const parameter of FORWARDED_QUERY_PARAMETERS) {
    const value = readSingleQueryValue(queryValues, parameter);
    if (value) {
      url.searchParams.set(parameter, value);
    }
  }

  return url;
}

function readSingleQueryValue(queryValues, parameter) {
  const value = queryValues[parameter];
  if (Array.isArray(value)) {
    return typeof value[0] === "string" ? value[0].trim() : "";
  }

  return typeof value === "string" ? value.trim() : "";
}

function copyHeader(upstreamResponse, response, upstreamName, responseName) {
  const value = upstreamResponse.headers.get(upstreamName);
  if (value) {
    response.set(responseName, value);
  }
}

function readConfig(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    console.error(`Could not read ${filePath}`, error);
    return {};
  }
}
