import { useState, useEffect } from "react";
import { Range } from "react-range";
import { subDays, startOfDay, addHours, format, differenceInHours } from "date-fns";

const today = new Date();
const allowedStart = subDays(startOfDay(today), 15); // 15 days ago
const allowedEnd = subDays(startOfDay(today), 1);    // yesterday (API max)

// Calculate total hours between range
const HOURS = differenceInHours(allowedEnd, allowedStart) + 24; // to include full last day
const STEP = 1;
const MIN = 0;
const MAX = HOURS - 1;

export default function TimelineSlider({ onChange }) {
  const [values, setValues] = useState([MAX - 24, MAX]);
  const baseDate = subDays(startOfDay(new Date()), 15);

  const getTimeFromValue = (val) => addHours(baseDate, val);

  useEffect(() => {
    const [start, end] = values;
    onChange(getTimeFromValue(start), getTimeFromValue(end));
  }, [values]);

  return (
    <div className="w-full px-4 md:px-10 py-6">
      <h4 className="text-sm font-semibold text-gray-700 mb-2">
        {format(getTimeFromValue(values[0]), "MMM dd, HH:00")} →{" "}
        {format(getTimeFromValue(values[1]), "MMM dd, HH:00")}
      </h4>

      <Range
        step={STEP}
        min={MIN}
        max={MAX}
        values={values}
        onChange={setValues}
        renderTrack={({ props, children }) => (
          <div
            {...props}
            className="h-2 w-full bg-gray-300 rounded"
            style={{ marginTop: "1rem" }}
          >
            {children}
          </div>
        )}
        renderThumb={({ props, index }) => {
          const { key, ...rest } = props; // Destructure key
          return (
            <div
              key={index} // Pass key explicitly
              {...rest} // Spread the rest (excluding key)
              className="h-5 w-5 bg-green-500 rounded-full shadow-md cursor-pointer"
            />
          );
        }}
      />
    </div>
  );
}
