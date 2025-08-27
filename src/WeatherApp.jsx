import { useState } from "react";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = "c2fadf9318da49d494292355252708";

  const fetchWeather = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
      );

      if (!response.ok) {
        throw new Error("Invalid city");
      }

      const data = await response.json();

      if (data.error) {
        throw new Error("Invalid city");
      }

      setWeather({
        temp: data.current.temp_c,
        humidity: data.current.humidity,
        condition: data.current.condition.text,
        wind: data.current.wind_kph,
      });
    } catch (error) {
      alert("Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: "#eaf6ff", padding: "20px", textAlign: "center" }}>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather} style={{ marginLeft: "8px", backgroundColor: "green", color: "white" }}>
        Search
      </button>

      {loading && <p>Loading data...</p>}

      {weather && (
        <div className="weather-cards" style={{ display: "flex", justifyContent: "center", marginTop: "20px", gap: "15px" }}>
          <div className="weather-card">
            <h4>Temperature</h4>
            <p>{weather.temp}°C</p>
          </div>
          <div className="weather-card">
            <h4>Humidity</h4>
            <p>{weather.humidity}%</p>
          </div>
          <div className="weather-card">
            <h4>Condition</h4>
            <p>{weather.condition}</p>
          </div>
          <div className="weather-card">
            <h4>Wind Speed</h4>
            <p>{weather.wind} kph</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;
