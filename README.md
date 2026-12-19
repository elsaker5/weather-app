# Weather App

A small weather app that shows the current weather for any city you search for. I built it to practise `fetch` and working with data from an API.

**Live demo:** https://elsaker5.github.io/weather-app/

## What it does

- Search for a city by name.
- Shows the current temperature in °C, what it feels like, the humidity, the wind speed and a short description of the weather.
- Shows a loading spinner while the request is running.
- Shows a clear message if the city is not found or the connection fails.
- Before the first search the page shows a short hint instead of an empty card.

## APIs

Both are free and need no API key:

- **Open-Meteo Geocoding API** (`https://geocoding-api.open-meteo.com/v1/search`) turns the city name into a latitude and longitude.
- **Open-Meteo Forecast API** (`https://api.open-meteo.com/v1/forecast`) takes those coordinates and returns the current conditions.

## Built with

- HTML5
- CSS: custom background and glass card, with the layout and components from Bootstrap
- Bootstrap 5.3 (via CDN)
- Vanilla JavaScript: `fetch`, `async`/`await`, template literals, objects to map the weather codes
- No framework, no build step, no backend

The page layout and styling are HTML, CSS and Bootstrap. The JavaScript is the part I wrote.

## How it works

All the code is in `js/index.js`.

- The form stops its default submit, reads the city name and calls `searchData()`.
- `searchData()` asks the geocoding API for the city. It takes the first result, and if there is none it shows "No city found. Check the spelling."
- `weatherData()` sends that latitude and longitude to the forecast API.
- `display()` writes the values into the page and shows the weather card.
- The weather code from the API is turned into a description and an emoji through two small objects.
- The requests are inside `try` / `catch`, so a failed request shows a message instead of leaving the page blank.

## Run it locally

Nothing to install and nothing to build.

1. Clone the repo:

   ```bash
   git clone https://github.com/elsaker5/weather-app.git
   cd weather-app
   ```

2. Open `index.html` in your browser. The page needs an internet connection, because the browser calls both APIs directly.

Or run a small local server:

```bash
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Known limits and what I want to add next

- Only the most common weather codes have a description and an icon. Other codes show "Weather condition unavailable" and a dash, and I want to fill in the full list.
- It shows the current weather only, with no hourly or multi-day forecast.
- A button to use my own location instead of typing the city.

## About

I am learning front-end development and building small projects to practise. This one was my first time using a real API, `async`/`await` and error handling with `try` / `catch`.
