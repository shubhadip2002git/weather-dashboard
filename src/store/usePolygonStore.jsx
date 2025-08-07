import { create } from "zustand";

export const usePolygonStore = create((set) => ({
  polygons: [],
  rules: {},
  weather: {},

  addPolygon: (polygon) =>
    set((state) => ({ polygons: [...state.polygons, polygon] })),

  removePolygon: (id) =>
    set((state) => ({
      polygons: state.polygons.filter((p) => p.id !== id),
    })),

  setRules: (polygonId, newRules) =>
    set((state) => ({
      rules: {
        ...state.rules,
        [polygonId]: newRules,
      },
    })),

  setWeather: (polygonId, weatherData) =>
    set((state) => ({
      weather: {
        ...state.weather,
        [polygonId]: weatherData,
      },
    })),
}));
