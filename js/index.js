const searchForm = document.getElementById("search-form");
const cityName = document.getElementById("city-name")
const feelsLike = document.getElementById("feels-like")
const humidity = document.getElementById("humidity")
const wind = document.getElementById("wind")
const weatherCard = document.getElementById("weather-card");
const cityInput = document.getElementById("city-input");
const weatherIcon = document.getElementById("weather-icon");
const temp = document.getElementById("temp");
const updatedAt = document.getElementById("updated-at");
const emptyState = document.getElementById("empty-state");
const weatherDesc = document.getElementById("weather-desc");
const statusError = document.getElementById("status");
const searchBtn = document.getElementById("search-btn");
let dataInput;
let dataDegree;
let dataSearch;
let spinner = `<div class="spinner-border spinner-border-sm" role="status">
  <span class="visually-hidden">Loading...</span>
</div>`;
const weatherDescriptions = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  61: "Light rain",
};

searchForm.addEventListener("submit", function (e) {
  e.preventDefault();

  dataInput = cityInput.value;

  if(dataInput){
    searchData();
  }
});

async function searchData() {
  searchBtn.innerHTML = spinner;
  statusError.classList.remove("d-none");
  statusError.textContent = "Searching...";
  try {
    let response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${dataInput}&count=5`,
    );

    if (response.ok) {
      let data = await response.json();

      dataSearch = data.results?.[0];

      if (!dataSearch) {
        statusError.textContent = "No city found. Check the spelling.";
        weatherCard.classList.add("d-none");
        return;
      }
searchBtn.classList.add("disabled");
     await weatherData();
      statusError.classList.add("d-none");
      
    }
  } catch (error) {
    statusError.textContent = "Check your internet and try again.";
  } finally {
    searchBtn.innerHTML = "Search";
    searchBtn.classList.remove("disabled");
  }
}

async function weatherData() {
  let response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${dataSearch.latitude}&longitude=${dataSearch.longitude}&current=temperature_2m,weather_code,apparent_temperature,relative_humidity_2m,wind_speed_10m&timezone=auto`,
  );

  if (response.ok) {
    let data = await response.json();

    dataDegree = data.current;

    display();
  }
}

function display() {
  weatherCard.classList.remove("d-none");
  emptyState.classList.add("d-none");
  temp.textContent = dataDegree.temperature_2m;
  const code = dataDegree.weather_code;
  const description =weatherDescriptions[code] ?? "Weather condition unavailable";
  weatherDesc.textContent = description;
  updatedAt.textContent = dataDegree.time;
  cityName.textContent = dataSearch.name;
  feelsLike.textContent =dataDegree.apparent_temperature + " °C";
  humidity.textContent =dataDegree.relative_humidity_2m + "%";
  wind.textContent =dataDegree.wind_speed_10m + " km/h";
  emptyState.classList.add("d-none");
  const icons = { 0: "☀️", 1: "🌤️", 2: "⛅", 3: "☁️" };
  weatherIcon.textContent =icons[dataDegree.weather_code] ?? "—";
}
