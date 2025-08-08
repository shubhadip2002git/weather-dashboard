
# 🌦️ MWV Weather Dashboard

This is a fully responsive weather dashboard built using **ReactJS** and **TailwindCSS**, where users can:
- Draw custom polygons on a map
- Select a time range using a dual-handle slider
- Fetch historical temperature data from **Open-Meteo Archive API**
- Apply custom rules to color each polygon based on temperature conditions

---

## Live Demo

👉 https://shubhadip-weather-dashboard.vercel.app

---

## Features

- Draw polygons on the map
- Fetch temperature data by time range
- Color polygons by rules

---

## Polygon Drawing & Deletion

- **Click** on the map to add polygon points (minimum 3, maximum 12)
- **Double-click** on the last point to complete and **save** the polygon
- Once completed, the polygon is automatically saved and added to the list
- **Long-press (click and hold)** on a polygon to delete it


---

## Tech Stack

- ReactJS (JavaScript)
- TailwindCSS
- Zustand (state management)
- React-Leaflet (maps)
- UUID (unique polygon IDs)
- Date-fns (date calculations)
- Open-Meteo Archive API

---

## How to Run Locally

1. Clone this repo:
```bash
git clone https://github.com/shubhadip2002git/weather-dashboard.git
cd weather-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

App runs at: `http://localhost:3000`

---

## 🔌 API Used

- https://archive-api.open-meteo.com/v1/archive?latitude=52.52&longitude=13.41&start_date=2025-07-18&end_date=2025-08-01&hourly=temperature_2m 

---

## Notes

- Slider caps automatically to prevent invalid API dates
- If user selects invalid range (like future), the app adjusts safely
- Coloring logic applies in real-time when rules or slider change

---

## Author

**Shubhadip Gorai**  
B.Tech IT Graduate, Techno Main Salt Lake (2025)  
GitHub: https://github.com/shubhadip2002git
Email: shubhadipgorai62@gmail.com

---

_Generated on August 07, 2025_
