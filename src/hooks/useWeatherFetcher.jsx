import { useEffect } from "react";
import { usePolygonStore } from "../store/usePolygonStore";
import { getCentroid } from "../utils/centroid";
import { format, isAfter } from "date-fns";

export default function useWeatherFetcher(startDateRaw, endDateRaw) {
  const { polygons, setWeather } = usePolygonStore();

  useEffect(() => {
    const fetchWeather = async () => {
      // ✅ Make sure both are valid Date objects
      const today = new Date();
      const start = new Date(startDateRaw);
      const end = new Date(endDateRaw);

      // ✅ Cap both to valid range (not in future, not undefined)
      let safeStart = isAfter(start, today) ? today : start;
      let safeEnd = isAfter(end, today) ? today : end;

      // ✅ If still start > end, swap them
      if (isAfter(safeStart, safeEnd)) {
        const temp = safeStart;
        safeStart = safeEnd;
        safeEnd = temp;
      }

      const sDate = format(safeStart, "yyyy-MM-dd");
      const eDate = format(safeEnd, "yyyy-MM-dd");

      console.log(" Final Request Date Range:", sDate, "to", eDate);

      for (let p of polygons) {
        const [lat, lon] = getCentroid(p.coords);
        const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${sDate}&end_date=${eDate}&hourly=temperature_2m`;

        console.log(" Fetching:", url);

        try {
          const res = await fetch(url);
          const data = await res.json();
          console.log(" Response:", data);

          const hourly = data.hourly?.temperature_2m || [];

          setWeather(p.id, {
            time: data.hourly?.time,
            temperature_2m: hourly,
          });
        } catch (err) {
          console.error(" API Error:", err);
        }
      }
    };

    if (polygons.length > 0 && startDateRaw && endDateRaw) {
      fetchWeather();
    }
  }, [polygons, startDateRaw, endDateRaw]);
}
