import { useState, useEffect } from "react";
import TimelineSlider from "./components/TimelineSlider";
import MapView from "./components/MapView";
import Sidebar from "./components/Sidebar";
import useWeatherFetcher from "./hooks/useWeatherFetcher";
import { usePolygonStore } from "./store/usePolygonStore";

function App() {
  const [timeRange, setTimeRange] = useState([null, null]);
  const polygons = usePolygonStore((state) => state.polygons);

  const handleTimeChange = (start, end) => {
    setTimeRange([start, end]);
    // console.log("Timeline Range:", start, end);
  };

  useWeatherFetcher(timeRange[0], timeRange[1]);

  useEffect(() => {
    console.log("Polygons:", polygons);
  }, [polygons]);   // ✅ Check if polygons are drawn

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <header className="p-4 text-center bg-white shadow">
        <h1 className="text-2xl font-bold">🌍 MWV Dashboard</h1>
      </header>

      <main className="p-4 flex flex-col md:flex-row gap-4">
        <Sidebar />
        <div className="flex-1">
          <TimelineSlider onChange={handleTimeChange} />
          <p className="text-sm text-gray-600 mb-2">
            Total polygons drawn: {polygons.length}
          </p>
          <MapView />
        </div>
      </main>
    </div>
  );
}

export default App;
