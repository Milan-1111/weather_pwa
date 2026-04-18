import { useState } from "react";
import axios from "axios";

const apiKey = process.env.REACT_APP_WEATHER_API_KEY;

function Weather() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [unit, setUnit] = useState("metric");

  // search by city
  const getWeather = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=${unit}`
      );
      setWeatherData(response.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      alert("City not found");
    }
  };

  // current location weather
  const getLocationWeather = () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;

      setLoading(true);
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=${unit}`
      );
      setWeatherData(res.data);
      setLoading(false);
    });
  };

  // toggle temperature unit
  const toggleTemp = () => {
    setUnit(unit === "metric" ? "imperial" : "metric");
  };

  return (
    <div className={`weather ${weatherData ? weatherData.weather[0].main : ""}`}>
      <h2>🌦 Smart Weather App</h2>

      <p className="subtitle">
        Check real-time weather anywhere in the world
      </p>

      <p className="tip">
        Enter a city below or use your current location 📍
      </p>

      {/* search section */}
      <div className="search-row">
        <input
          type="text"
          placeholder="Enter city (Delhi, London...)"
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {/* extra buttons */}
      <div className="extra-buttons">
        <button onClick={getLocationWeather}>Use My Location</button>
        <button onClick={toggleTemp}>Toggle °C / °F</button>
      </div>

      {/* loading spinner */}
      {loading && <div className="loader"></div>}

      {/* weather result */}
      {weatherData && (
        <div className="result">
          <h3>{weatherData.name}</h3>
          <img
            className="weather-icon"
            src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@4x.png`}
            alt="weather icon"
          />
          <p>
            Temperature: {weatherData.main.temp}{" "}
            {unit === "metric" ? "°C" : "°F"}
          </p>
          <p>Humidity: {weatherData.main.humidity}%</p>
          <p>Condition: {weatherData.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default Weather;