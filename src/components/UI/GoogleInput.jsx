import { useRef, useEffect, useState } from "react";

const GoogleInput = ({destinationData}) => {
  // Container where Google Autocomplete UI will be inserted
  const containerRef = useRef(null);

  // Prevent double initialization in React Strict Mode (dev)
  const initializedRef = useRef(false);
  const [ result, setResult ] = useState(null);

  useEffect(() => {
    async function init() {
      if (initializedRef.current) return;
      initializedRef.current = true;

      if (!window.google || !window.google.maps) return;

      // Load Places library
      const { PlaceAutocompleteElement } =
        await window.google.maps.importLibrary("places");

      // Create autocomplete element with options
      const autocompleteElement = new PlaceAutocompleteElement({
        // Optional: only India
        // includedRegionCodes: ["IN"],
        // Optional: only some primary types
        // includedPrimaryTypes: ["locality", "tourist_attraction"],
        requestedLanguage: "en",
      });

      // Attach to container
      if (containerRef.current && containerRef.current.childElementCount === 0) {
        containerRef.current.append(autocompleteElement);
      }

      // Listen for selection
      autocompleteElement.addEventListener(
        "gmp-select",
        async ({ placePrediction }) => {
          // Convert prediction to Place object
          const place = placePrediction.toPlace();

          // Fetch fields you need
          await place.fetchFields({
            fields: ["displayName", "formattedAddress", "location"],
          });

          const data = place.toJSON();
           // SEND DATA TO PARENT HERE
          if (destinationData) destinationData(data);
          console.log("Full place JSON:", data);

          // Practical usage:
          const name = data.displayName?.text || data.displayName || "(no name)";
          const address = data.formattedAddress;
          const location = data.location?.toJSON ? data.location.toJSON() : data.location;
          console.log("Name:", name);
          console.log("Address:", address);
          console.log("Location (lat/lng):", location);
        }
      );
    }

    init().catch(console.error);
  }, [destinationData]);

  return (
    <div>
      <label className="block mb-2 font-medium">Enter Address :</label>
      {/* This container will receive and render the Google Autocomplete UI */}
      <div
        ref={containerRef}
        className="border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors"
      />
    </div>
  );
};

export default GoogleInput;
