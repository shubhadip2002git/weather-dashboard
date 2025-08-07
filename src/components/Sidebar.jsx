import { useState } from 'react';
import { usePolygonStore } from '../store/usePolygonStore';

export default function Sidebar() {
  const { polygons, setRules } = usePolygonStore();
  const [field, setField] = useState('temperature_2m');

  const [thresholds, setThresholds] = useState([
    { operator: '<', value: 10, color: 'red' },
    { operator: '>=', value: 10, color: 'blue' },
    { operator: '>=', value: 25, color: 'green' },
  ]);

  const handleSaveRules = (id) => {
    setRules(id, { field, thresholds });
    alert('Rules saved for polygon ' + id.slice(0, 4));
  };

  return (
    <div className="w-full md:w-80 bg-white p-4 shadow-md rounded-md mb-4 md:mb-0">
      <h2 className="text-lg font-bold mb-2">🎛 Data Source & Rules</h2>

      <label className="block mb-2 font-medium">Data Field</label>
      <select
        className="w-full p-2 border rounded mb-4"
        value={field}
        onChange={(e) => setField(e.target.value)}
      >
        <option value="temperature_2m">temperature_2m</option>
        {/* Add more options if needed */}
      </select>

      <h3 className="font-semibold mb-1">Color Rules</h3>
      {thresholds.map((rule, i) => (
        <div key={i} className="flex items-center gap-2 mb-2">
          <select
            value={rule.operator}
            onChange={(e) =>
              setThresholds((r) =>
                r.map((item, index) =>
                  index === i ? { ...item, operator: e.target.value } : item
                )
              )
            }
            className="border px-1 rounded"
          >
            <option>{'<'}</option>
            <option>{'<='}</option>
            <option>{'>='}</option>
          </select>

          <input
            type="number"
            value={rule.value}
            onChange={(e) =>
              setThresholds((r) =>
                r.map((item, index) =>
                  index === i ? { ...item, value: +e.target.value } : item
                )
              )
            }
            className="w-16 border px-1 rounded"
          />

          <input
            type="text"
            value={rule.color}
            onChange={(e) =>
              setThresholds((r) =>
                r.map((item, index) =>
                  index === i ? { ...item, color: e.target.value } : item
                )
              )
            }
            className="w-16 border px-1 rounded"
            placeholder="Color"
          />
        </div>
      ))}

      <hr className="my-4" />

      <h3 className="font-semibold mb-1">Assign to Polygon</h3>
      {polygons.map((p) => (
        <button
          key={p.id}
          onClick={() => handleSaveRules(p.id)}
          className="bg-blue-600 text-white text-sm px-3 py-1 rounded mb-2 block w-full hover:bg-blue-700"
        >
          Save Rules for Polygon {p.id.slice(0, 4)}
        </button>
      ))}
    </div>
  );
}
