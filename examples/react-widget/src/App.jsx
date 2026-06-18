import { useEffect, useRef, useState } from "react";

const PLACEFIELD_SCRIPT = "https://cdn.placefield.dev/placefield-widget.min.js";

function loadPlaceFieldWidget() {
  if (window.PlaceField && window.PlaceField.widget) {
    return Promise.resolve(window.PlaceField);
  }

  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${PLACEFIELD_SCRIPT}"]`);
    if (existing) {
      existing.addEventListener("load", () => resolve(window.PlaceField), { once: true });
      existing.addEventListener("error", reject, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = PLACEFIELD_SCRIPT;
    script.async = true;
    script.onload = () => resolve(window.PlaceField);
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

export default function App() {
  const inputRef = useRef(null);
  const [selectedResult, setSelectedResult] = useState(null);
  const [status, setStatus] = useState("Loading PlaceField widget...");

  useEffect(() => {
    let cancelled = false;
    let widgetInstance = null;

    loadPlaceFieldWidget()
      .then((PlaceField) => {
        if (cancelled || !inputRef.current) {
          return;
        }

        widgetInstance = PlaceField.widget(inputRef.current, {
          endpoint: "https://api.placefield.dev/v1/locations/autocomplete",
          key: "pf_pub_xxx",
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
          onSelect: setSelectedResult
        });

        setStatus("Ready");
      })
      .catch((error) => {
        setStatus(`Failed to load PlaceField widget: ${error.message}`);
      });

    return () => {
      cancelled = true;
      if (widgetInstance) {
        widgetInstance.destroy();
      }
    };
  }, []);

  return (
    <main>
      <p>
        <a href="/">Back to examples</a>
      </p>
      <h1>React example using Full Widget</h1>
      <p>
        A small React example using the hosted Full Widget for city, administrative
        area, and country autocomplete.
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
