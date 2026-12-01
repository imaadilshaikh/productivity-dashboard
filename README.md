# 🚀 Productivity Dashboard

A modern, all-in-one web-based **Productivity Dashboard** built with vanilla **HTML5, CSS3, and JavaScript**. It combines real-time weather and time-aware dynamic backgrounds with essential daily workflow tools in a clean, themeable interface.

🔗 **Live Demo:** [https://productivity-dashboard-by-as.netlify.app/](https://productivity-dashboard-by-as.netlify.app/)

---

## ✨ Features

* **🌤️ Dynamic Weather & Time-Aware Header**
  * Real-time clock, day, and date display with automatic `AM/PM` formatting.
  * Live weather updates (temperature, condition, humidity, wind speed, and wind direction) powered by **WeatherAPI**.
  * Automatic header background switching based on the time of day (Morning, Afternoon, Evening, and Night).
* **🎨 Multi-Palette Theme Switcher**
  * Instant color-palette toggling using CSS custom properties (`--pri`, `--sec`, `--tri1`, `--tri2`).
* **✅ To-Do List Manager**
  * Add tasks with titles, detailed descriptions, and priority/important tags.
  * Mark tasks as completed and manage active items cleanly.
* **📅 Hourly Daily Planner**
  * Structured time-slot inputs to plan out your entire day hour by hour.
* **💡 Daily Motivation Card**
  * Dedicated distraction-free view displaying daily motivational quotes with date tracking.
* **⏱️ Pomodoro Timer**
  * Built-in focus timer with **Work** and **Break** session indicators to boost deep-work sessions.
* **🎯 Daily Goals & Sticky Notes**
  * Create, view, and delete visual sticky-note cards for your daily targets and quick notes.

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3 (Flexbox, CSS Variables, Custom `@font-face`), Vanilla JavaScript (ES6+)
* **API:** [WeatherAPI](https://www.weatherapi.com/)
* **Typography:** Aeonik Font Family
* **Deployment:** Netlify

---

## 📂 Project Structure

```text
productivity-dashboard/
├── index.html          # Main application layout and full-page feature views
├── style.css           # Custom styling, theme variables, and module layouts
├── script.js           # Weather API integration, clock/theme logic, and interactive modules
├── font/               # Aeonik custom font files
└── README.md           # Project documentation
