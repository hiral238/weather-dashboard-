# HIRR WEATHER — Weather Dashboard

A responsive weather dashboard built with HTML, CSS and vanilla JavaScript.

## Features
- Live current weather conditions
- Search cities worldwide
- Optional browser geolocation
- Celsius / Fahrenheit toggle
- Humidity, wind, UV and precipitation metrics
- 7-day forecast and 12-hour outlook
- Responsive desktop and mobile design

## Run locally
1. Extract the ZIP and open the folder in VS Code.
2. Start Live Server, or open `index.html` in a modern browser.
3. Allow internet access for live weather data.
4. Search for a city or use **My location**. Geolocation generally requires localhost or HTTPS and browser permission.

## APIs
- Forecast: https://open-meteo.com/en/docs
- Geocoding: https://open-meteo.com/en/docs/geocoding-api

No API key is required for this personal/demo project. Review provider terms and attribution requirements before public or commercial deployment.

## Files
- `index.html` — dashboard structure
- `style.css` — responsive dark UI
- `script.js` — API requests, search, rendering and unit conversion

Default city: Godhra, Gujarat. Geolocation is optional; if denied, city search remains available.
