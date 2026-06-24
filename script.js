/**
 * SKYLINE WEATHER
 * Clean, production-ready, modular vanilla JavaScript weather application.
 * Follows an IIFE pattern to avoid global scope pollution.
 */
(() => {
  'use strict';

  // ==========================================================================
  // 1. MOCK DATA BASE
  // ==========================================================================
  const mockWeatherData = {
    "karachi": {
      cityName: "Karachi",
      temp: 90,
      tempHigh: 96,
      tempLow: 82,
      condition: "Humid & Sunny",
      conditionCode: "clear",
      windSpeed: "24 km/h",
      windDesc: "Strong sea breeze blowing from the Arabian Sea.",
      humidity: "70%",
      humidityDesc: "High humidity makes it feel warmer.",
      uvIndex: "9",
      uvDesc: "Very high exposure risk. Wear sunscreen.",
      visibility: "8 km",
      visibilityDesc: "Moderate haze due to coastal humidity.",
      forecast: [
        { condition: "Sunny", conditionCode: "clear", tempHigh: 95, tempLow: 81 },
        { condition: "Mostly Sunny", conditionCode: "clear", tempHigh: 94, tempLow: 82 },
        { condition: "Partly Cloudy", conditionCode: "partlyCloudy", tempHigh: 93, tempLow: 80 },
        { condition: "Partly Cloudy", conditionCode: "partlyCloudy", tempHigh: 93, tempLow: 81 },
        { condition: "Sunny", conditionCode: "clear", tempHigh: 94, tempLow: 82 }
      ]
    },
    "lahore": {
      cityName: "Lahore",
      temp: 98,
      tempHigh: 104,
      tempLow: 86,
      condition: "Hot & Sunny",
      conditionCode: "clear",
      windSpeed: "10 km/h",
      windDesc: "Gentle dry breeze from the East.",
      humidity: "45%",
      humidityDesc: "Dry and hot air quality.",
      uvIndex: "10",
      uvDesc: "Extreme UV levels. Avoid direct sunlight.",
      visibility: "10 km",
      visibilityDesc: "Clear skies over the historical minarets.",
      forecast: [
        { condition: "Hot & Sunny", conditionCode: "clear", tempHigh: 105, tempLow: 87 },
        { condition: "Sunny", conditionCode: "clear", tempHigh: 104, tempLow: 86 },
        { condition: "Mostly Sunny", conditionCode: "clear", tempHigh: 103, tempLow: 85 },
        { condition: "Partly Cloudy", conditionCode: "partlyCloudy", tempHigh: 101, tempLow: 84 },
        { condition: "Thundershowers", conditionCode: "rainy", tempHigh: 96, tempLow: 80 }
      ]
    },
    "islamabad": {
      cityName: "Islamabad",
      temp: 88,
      tempHigh: 95,
      tempLow: 75,
      condition: "Partly Cloudy",
      conditionCode: "partlyCloudy",
      windSpeed: "12 km/h",
      windDesc: "Cool breeze coming from the Margalla Hills.",
      humidity: "55%",
      humidityDesc: "Comfortable ambient moisture levels.",
      uvIndex: "8",
      uvDesc: "High UV index. Sunglasses recommended.",
      visibility: "12 km",
      visibilityDesc: "Beautiful clear view of the mountain ranges.",
      forecast: [
        { condition: "Scattered Rain", conditionCode: "rainy", tempHigh: 86, tempLow: 72 },
        { condition: "Partly Cloudy", conditionCode: "partlyCloudy", tempHigh: 90, tempLow: 74 },
        { condition: "Sunny", conditionCode: "clear", tempHigh: 93, tempLow: 76 },
        { condition: "Mostly Sunny", conditionCode: "clear", tempHigh: 94, tempLow: 77 },
        { condition: "Clear Sky", conditionCode: "clear", tempHigh: 95, tempLow: 78 }
      ]
    },
    "peshawar": {
      cityName: "Peshawar",
      temp: 94,
      tempHigh: 100,
      tempLow: 80,
      condition: "Sunny",
      conditionCode: "clear",
      windSpeed: "8 km/h",
      windDesc: "Gentle northwesterly breeze.",
      humidity: "40%",
      humidityDesc: "Relatively dry and warm air.",
      uvIndex: "9",
      uvDesc: "Very high risk. Shade is advised during midday.",
      visibility: "10 km",
      visibilityDesc: "Dusty conditions causing mild haze.",
      forecast: [
        { condition: "Sunny", conditionCode: "clear", tempHigh: 101, tempLow: 81 },
        { condition: "Sunny", conditionCode: "clear", tempHigh: 102, tempLow: 82 },
        { condition: "Partly Cloudy", conditionCode: "partlyCloudy", tempHigh: 98, tempLow: 79 },
        { condition: "Mostly Sunny", conditionCode: "clear", tempHigh: 99, tempLow: 80 },
        { condition: "Sunny", conditionCode: "clear", tempHigh: 101, tempLow: 81 }
      ]
    },
    "quetta": {
      cityName: "Quetta",
      temp: 78,
      tempHigh: 85,
      tempLow: 62,
      condition: "Clear Sky",
      conditionCode: "clear",
      windSpeed: "16 km/h",
      windDesc: "Brisk mountain winds.",
      humidity: "25%",
      humidityDesc: "Very dry alpine air.",
      uvIndex: "7",
      uvDesc: "Protection required during peak hours.",
      visibility: "14 km",
      visibilityDesc: "Excellent visibility across the valley.",
      forecast: [
        { condition: "Sunny", conditionCode: "clear", tempHigh: 86, tempLow: 63 },
        { condition: "Sunny", conditionCode: "clear", tempHigh: 87, tempLow: 64 },
        { condition: "Sunny", conditionCode: "clear", tempHigh: 85, tempLow: 62 },
        { condition: "Partly Cloudy", conditionCode: "partlyCloudy", tempHigh: 83, tempLow: 60 },
        { condition: "Sunny", conditionCode: "clear", tempHigh: 84, tempLow: 61 }
      ]
    }
  };

  // ==========================================================================
  // 2. VECTOR ICONS MAP (MINIMALIST VECTOR OUTLINES)
  // ==========================================================================
  const svgIcons = {
    clear: `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
        <circle cx="12" cy="12" r="5" stroke-linecap="round" stroke-linejoin="round" />
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41m12.72-12.72l-1.41 1.41" />
      </svg>
    `,
    cloudy: `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
      </svg>
    `,
    partlyCloudy: `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 2.25a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM6.16 5.1a.75.75 0 011.06 0l1.06 1.06a.75.75 0 11-1.06 1.06L6.16 6.16a.75.75 0 010-1.06zM17.84 5.1a.75.75 0 010 1.06l-1.06 1.06a.75.75 0 11-1.06-1.06l1.06-1.06a.75.75 0 011.06 0zM12 5.25a6.75 6.75 0 00-6.74 6.275 4.5 4.5 0 013.99 4.475H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-3.574.355z" />
        <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
      </svg>
    `,
    rainy: `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
        <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 20.25l-.75 2.25m4.5-2.25l-.75 2.25m-3-2.25l-.75 2.25m5.25-2.25l-.75 2.25" />
      </svg>
    `,
    mist: `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 9h16.5M3.75 12h16.5m-16.5 3h16.5M6 18h12" />
      </svg>
    `,
    snowy: `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 20h.008v.008H9V20zm3 0h.008v.008H12V20zm3 0h.008v.008H15V20zm-3 2h.008v.008H12V22z" />
      </svg>
    `
  };

  // ==========================================================================
  // 3. DOM ELEMENT CACHE
  // ==========================================================================
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const searchSubmit = document.getElementById("search-submit");
  const searchError = document.getElementById("search-error");
  const emptyState = document.getElementById("empty-state");
  const weatherDashboard = document.getElementById("weather-dashboard");
  const quickTagsContainer = document.getElementById("quick-tags");

  // Dashboard Fields
  const weatherDate = document.getElementById("weather-date");
  const weatherCity = document.getElementById("weather-city");
  const weatherIconMain = document.getElementById("weather-icon-main");
  const weatherTemp = document.getElementById("weather-temp");
  const weatherCondition = document.getElementById("weather-condition");
  const tempHigh = document.getElementById("temp-high");
  const tempLow = document.getElementById("temp-low");
  const forecastList = document.getElementById("forecast-list");

  // Metrics Fields
  const metricWind = document.getElementById("metric-wind");
  const metricWindDesc = document.getElementById("metric-wind-desc");
  const metricHumidity = document.getElementById("metric-humidity");
  const metricHumidityDesc = document.getElementById("metric-humidity-desc");
  const metricUv = document.getElementById("metric-uv");
  const metricUvDesc = document.getElementById("metric-uv-desc");
  const metricVisibility = document.getElementById("metric-visibility");
  const metricVisibilityDesc = document.getElementById("metric-visibility-desc");

  // ==========================================================================
  // 4. UTILITIES & HELPERS
  // ==========================================================================
  
  /**
   * Generates localized current date string.
   */
  const getCurrentDateString = () => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    }).format(new Date());
  };

  /**
   * Generates a 5-day list of day name strings starting from tomorrow.
   */
  const getForecastDayNames = () => {
    const days = [];
    const date = new Date();
    for (let i = 1; i <= 5; i++) {
      const nextDate = new Date(date);
      nextDate.setDate(date.getDate() + i);
      days.push(nextDate.toLocaleDateString('en-US', { weekday: 'long' }));
    }
    return days;
  };

  /**
   * Display a clean, inline search error and trigger physical shake.
   */
  const showError = (message) => {
    // Inject message
    searchError.textContent = message;
    searchError.classList.add("visible");
    
    // Add visual error cue (red border/shake) to input
    searchInput.classList.add("shake");
    searchInput.style.borderColor = "var(--danger)";
    
    // Remove shake animation class once it finishes to allow re-triggering
    setTimeout(() => {
      searchInput.classList.remove("shake");
    }, 400);
  };

  /**
   * Clear active error styling from search.
   */
  const clearError = () => {
    searchError.textContent = "";
    searchError.classList.remove("visible");
    searchInput.style.borderColor = "";
  };

  // ==========================================================================
  // 5. RENDERING CORE
  // ==========================================================================

  /**
   * Render city data dynamically in the main dashboard view.
   */
  const renderWeather = (data) => {
    // 1. Set current date & city names
    weatherDate.textContent = getCurrentDateString();
    weatherCity.textContent = data.cityName;

    // 2. Set current temperature and main status text
    weatherTemp.textContent = `${data.temp}°`;
    weatherCondition.textContent = data.condition;
    tempHigh.textContent = `H: ${data.tempHigh}°`;
    tempLow.textContent = `L: ${data.tempLow}°`;

    // 3. Inject Main Weather Icon
    const iconCode = data.conditionCode;
    weatherIconMain.innerHTML = svgIcons[iconCode] || svgIcons.clear;

    // 4. Inject 2x2 Grid Metrics
    metricWind.textContent = data.windSpeed;
    metricWindDesc.textContent = data.windDesc;
    metricHumidity.textContent = data.humidity;
    metricHumidityDesc.textContent = data.humidityDesc;
    metricUv.textContent = data.uvIndex;
    metricUvDesc.textContent = data.uvDesc;
    metricVisibility.textContent = data.visibility;
    metricVisibilityDesc.textContent = data.visibilityDesc;

    // 5. Generate and render 5-Day Forecast rows
    const dayNames = getForecastDayNames();
    forecastList.innerHTML = ""; // Clear existing rows

    data.forecast.forEach((dayData, index) => {
      const forecastItem = document.createElement("div");
      forecastItem.classList.add("forecast-item");
      
      const dayName = dayNames[index];
      const iconMarkup = svgIcons[dayData.conditionCode] || svgIcons.clear;

      forecastItem.innerHTML = `
        <span class="forecast-day">${dayName}</span>
        <div class="forecast-icon-wrap" aria-hidden="true">${iconMarkup}</div>
        <span class="forecast-desc">${dayData.condition}</span>
        <div class="forecast-temps">
          <span class="forecast-temp-max">${dayData.tempHigh}°</span>
          <span class="forecast-temp-min">${dayData.tempLow}°</span>
        </div>
      `;
      forecastList.appendChild(forecastItem);
    });

    // 6. Transition animations: Hide empty state, Show Dashboard
    if (weatherDashboard.style.display === "none" || weatherDashboard.style.display === "") {
      // Fade out empty state
      emptyState.style.opacity = "0";
      setTimeout(() => {
        emptyState.classList.add("hidden");
        weatherDashboard.style.display = "grid";
        weatherDashboard.classList.add("fade-in");
        weatherDashboard.classList.add("active");
        weatherDashboard.removeAttribute("aria-hidden");
      }, 200);
    } else {
      // If dashboard is already visible, perform a smooth content refresh flash
      weatherDashboard.classList.remove("fade-in");
      void weatherDashboard.offsetWidth; // Trigger reflow
      weatherDashboard.classList.add("fade-in");
    }
  };

  // ==========================================================================
  // 6. EVENT BINDINGS
  // ==========================================================================

  /**
   * Triggers lookup and UI state shift for a targeted city input.
   */
  const handleSearchLookup = (rawQuery) => {
    const query = rawQuery.trim().toLowerCase();
    
    // Empty Query handling
    if (!query) {
      showError("Please enter a city name to search.");
      return;
    }

    // Lookup matching query in mock DB
    const matchedData = mockWeatherData[query];

    if (matchedData) {
      clearError();
      renderWeather(matchedData);
      searchInput.value = matchedData.cityName; // Sync input display capitalization
    } else {
      showError(`City "${rawQuery.trim()}" not found. Try searching for Karachi or Lahore.`);
    }
  };

  // 1. Form Submission
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = searchInput.value;
    handleSearchLookup(query);
  });

  // 2. Typing Input resets errors dynamically for a premium, organic UI feel
  searchInput.addEventListener("input", () => {
    if (searchError.classList.contains("visible")) {
      clearError();
    }
  });

  // 3. Quick Tag buttons select action
  quickTagsContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-tag");
    if (!btn) return;
    
    const targetCity = btn.dataset.city;
    if (targetCity) {
      searchInput.value = targetCity;
      handleSearchLookup(targetCity);
    }
  });
})();
