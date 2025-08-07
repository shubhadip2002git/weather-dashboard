# 🌦️ MWV Weather Dashboard

This is a fully responsive weather dashboard built using **ReactJS** and **TailwindCSS**, where users can:
- Draw custom polygons on a map
- Select a time range using a dual-handle slider
- Fetch historical temperature data from **Open-Meteo Archive API**
- Apply custom rules to color each polygon based on temperature conditions

---

## 🚀 Live Demo

👉 [Your Vercel Link Here](https://your-project.vercel.app) *(Replace after deployment)*

---

## 📸 Features

- 🗺️ Draw polygons (min 3 – max 12 points) on an interactive map
- 🕒 Timeline slider to pick time range (last 15 days, hourly data)
- 🌡️ Weather fetch using polygon centroid + Open-Meteo API
- 🎨 Rules engine to color polygons based on temperature (>, <, =)
- ⚙️ Zustand for state management
- 📱 Fully responsive UI with TailwindCSS

---

## 🛠️ Tech Stack

- ReactJS (JavaScript)
- TailwindCSS
- Zustand (state management)
- React-Leaflet (maps)
- UUID (unique polygon IDs)
- Date-fns (date calculations)
- Open-Meteo Archive API

---

## ▶️ How to Run Locally

1. Clone this repo:
```bash
git clone https://github.com/your-username/weather-dashboard.git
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

- [Open-Meteo Archive API](https://open-meteo.com/en/docs/historical-weather-api)
- Only supports past data (not future dates)

---

## 🧠 Notes

- Slider caps automatically to prevent invalid API dates
- If user selects invalid range (like future), the app adjusts safely
- Coloring logic applies in real-time when rules or slider change

---

## 👨‍💻 Author

**Shubhadip Gorai**  
B.Tech IT Graduate, Techno Main Salt Lake (2025)  
GitHub: [your-username]  
Email: [your-email@example.com]

---

_Generated on August 07, 2025_
