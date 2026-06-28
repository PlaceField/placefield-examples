import { useEffect, useRef, useState } from "react";
import {
  createPlaceFieldWidget,
  type PlaceFieldAutocompleteResult,
  type PlaceFieldWidgetInstance,
  type PlaceFieldWidgetOptions
} from "@placefield/widget";

const PLACEFIELD_KEY = "pf_pub_xxx";

export default function App() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedResult, setSelectedResult] = useState<PlaceFieldAutocompleteResult | null>(null);
  const [status, setStatus] = useState("Loading PlaceField widget...");

  useEffect(() => {
    let cancelled = false;
    let widgetInstance: PlaceFieldWidgetInstance | undefined;

    if (PLACEFIELD_KEY === "pf_pub_xxx") {
      setStatus("Replace pf_pub_xxx with a public browser key and allowlist this origin before trying autocomplete.");
      return undefined;
    }

    if (!inputRef.current) {
      setStatus("Location input was not found.");
      return undefined;
    }

    const options: PlaceFieldWidgetOptions = {
      key: PLACEFIELD_KEY,
      geoBias: "country",
      typePreset: "default",
      lang: "en",
      mobile: "fullscreen",
      fields: {
        id: "#location_id",
        country: "#country",
        hierarchy: "#hierarchy",
        lat: "#lat",
        lon: "#lon"
      },
      onSelect: setSelectedResult,
      onError(error) {
        setStatus(error.message);
      }
    };

    createPlaceFieldWidget(inputRef.current, options)
      .then((instance) => {
        if (cancelled) {
          instance.destroy();
          return;
        }

        widgetInstance = instance;
        setStatus("Ready");
      })
      .catch((error) => {
        if (cancelled) {
          return;
        }

        setStatus(`Failed to load PlaceField widget: ${error.message}`);
      });

    return () => {
      cancelled = true;
      widgetInstance?.destroy();
    };
  }, []);

  return (
    <main>
      <p>
        <a href="https://github.com/PlaceField/placefield-examples">PlaceField examples</a>
      </p>
      <h1>React TypeScript example using Full Widget</h1>
      <p>
        A small React/Vite TypeScript example using <code>@placefield/widget</code>{" "}
        with the hosted Full Widget for city, administrative area, and country autocomplete.
      </p>
      <p>
        This example uses <code>geoBias: "country"</code>. Use <code>geoBias: "nearby"</code>{" "}
        when nearby ranking matters.
      </p>

      <form>
        <label htmlFor="location">
          Location
          <input ref={inputRef} id="location" name="location" autoComplete="off" />
        </label>

        <input id="location_id" name="location_id" type="hidden" />
        <input id="country" name="country" type="hidden" />
        <input id="hierarchy" name="hierarchy" type="hidden" />
        <input id="lat" name="lat" type="hidden" />
        <input id="lon" name="lon" type="hidden" />
      </form>

      <p className="status">{status}</p>
      <pre>{selectedResult ? JSON.stringify(selectedResult, null, 2) : "Select a result."}</pre>
    </main>
  );
}
