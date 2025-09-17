let apiKey = "cb84514c56f84554b1f83548251609"; 

async function getWeather() {
  let city = document.getElementById("cityInput").value.trim() || "Hyderabad";
  let url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(city)}&days=7&aqi=yes&alerts=no`;

  try {
    let response = await axios.get(url);
    let data = response.data;

    // Current Weather
    document.getElementById("cityName").innerText = data.location.name;
    document.getElementById("temperature").innerText = `${data.current.temp_c} °C`;
    document.getElementById("weatherDesc").innerText = data.current.condition.text;
    document.getElementById("weatherIcon").src = "https:" + data.current.condition.icon;
    document.getElementById("humidity").innerText = data.current.humidity;
    document.getElementById("wind").innerText = data.current.wind_kph;

    // Air Quality
    if (data.current.air_quality) {
      document.getElementById("pm25").innerText = data.current.air_quality.pm2_5.toFixed(1);
      document.getElementById("pm10").innerText = data.current.air_quality.pm10.toFixed(1);
      document.getElementById("o3").innerText = data.current.air_quality.o3.toFixed(1);
    } else {
      document.getElementById("pm25").innerText = "--";
      document.getElementById("pm10").innerText = "--";
      document.getElementById("o3").innerText = "--";
    }

    // UV Index
    document.getElementById("uv").innerText = data.current.uv;

    // Hourly Forecast (first 6 hours)
    let hourlyDiv = document.getElementById("hourlyForecast");
    hourlyDiv.innerHTML = "";
    data.forecast.forecastday[0].hour.slice(0, 6).forEach(hour => {
      let time = new Date(hour.time).getHours();
      hourlyDiv.innerHTML += `
        <div class="forecast-hour">
          <p>${time}:00</p>
          <img src="https:${hour.condition.icon}" width="40">
          <p>${hour.temp_c} °C</p>
        </div>
      `;
    });

    // Daily Forecast (7 days)
    let dailyDiv = document.getElementById("dailyForecast");
    dailyDiv.innerHTML = "";
    data.forecast.forecastday.forEach(day => {
      let weekday = new Date(day.date).toLocaleDateString("en-US", { weekday: "short" });
      dailyDiv.innerHTML += `
        <div class="col-md-3 forecast-card text-center">
          <h6>${weekday}</h6>
          <img src="https:${day.day.condition.icon}" width="50">
          <p>${day.day.avgtemp_c} °C</p>
          <small>${day.day.condition.text}</small>
        </div>
      `;
    });

  } catch (error) {
    console.error(error);
    alert("City not found or API issue!");
  }
}

// Load default city
getWeather();
