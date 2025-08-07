import { useState } from "react";
import { MapContainer, TileLayer, Polygon, useMapEvents } from "react-leaflet";
import { usePolygonStore } from "../store/usePolygonStore";
import { v4 as uuidv4 } from "uuid";

function DrawPolygon({ setDrawing }) {
  const [tempPoints, setTempPoints] = useState([]);
  const { addPolygon } = usePolygonStore();

  useMapEvents({
    click(e) {
      if (!setDrawing) return;
      const { lat, lng } = e.latlng;
      setTempPoints((prev) => [...prev, [lat, lng]]);
    },
    dblclick() {
      if (tempPoints.length > 12) {
        alert(" Maximum 12 points allowed.");
      }
      else if (tempPoints.length < 3) {
        alert(" Minimum 3 points required to create a polygon.");
      }
      else if (tempPoints.length >= 3 && tempPoints.length <= 12) {
        const newPolygon = { id: uuidv4(), coords: tempPoints };
        console.log("Polygon created:", newPolygon);
        addPolygon(newPolygon);
      }
      setTempPoints([]);
      setDrawing(false);
    },
  });

  return tempPoints.length > 0 ? (
    <Polygon positions={tempPoints} pathOptions={{ color: "blue" }} />
  ) : null;
}

function getAverageTemperature(tempArray) {
  if (!tempArray || tempArray.length === 0) return null;
  const sum = tempArray.reduce((a, b) => a + b, 0);
  return sum / tempArray.length;
}

function getColorFromRules(rules, value) {
  for (let rule of rules.thresholds) {
    const { operator, value: threshold, color } = rule;
    if (
      (operator === "<" && value < threshold) ||
      (operator === "<=" && value <= threshold) ||
      (operator === ">" && value > threshold) ||
      (operator === ">=" && value >= threshold) ||
      (operator === "=" && value === threshold)
    ) {
      return color;
    }
  }
  return "gray"; // default color
}

export default function MapView() {
  const { polygons, removePolygon, rules, weather } = usePolygonStore();
  const [drawing, setDrawing] = useState(false);

  return (
    <div className="h-[500px] w-full mt-4">
      <button
        className="mb-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        onClick={() => setDrawing((prev) => !prev)}
      >
        {drawing ? "Cancel Drawing" : "Start Drawing Polygon"}
      </button>

      <MapContainer
        center={[22.5726, 88.3639]}
        zoom={13}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}
        doubleClickZoom={false}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {drawing && <DrawPolygon setDrawing={setDrawing} />}

        {polygons.map((poly) => {
          const w = weather[poly.id];
          const ruleSet = rules[poly.id];

          let avgTemp = getAverageTemperature(w?.temperature_2m);
          let color =
            ruleSet && avgTemp != null
              ? getColorFromRules(ruleSet, avgTemp)
              : "gray";

          return (
            <Polygon
              key={poly.id}
              positions={poly.coords}
              pathOptions={{ color }}
              eventHandlers={{
                contextmenu: () => {
                  if (window.confirm("Delete this polygon?")) {
                    removePolygon(poly.id);
                  }
                },
              }}
            />
          );
        })}
      </MapContainer>
    </div>
  );
}
