import axios from "axios";
import { useEffect, useState } from "react";
import "./App.css";

const cities= ["Kathmandu", "Pokhara", "Butwal", "Dhangadi", "Mahendranagar"];

function Home() {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState("Kathmandu");
  const [unit, setUnit] = useState(localStorage.getItem("unit")??"metric");

  const fetchWeatherData = async (selectedCity) => {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${selectedCity}&appid=21a55c335e28cf0a337f6ebc415d8d53&units=${unit}`,
    );
    setWeatherData(response.data);
  };

  useEffect(() => {
    fetchWeatherData(city);
  }, [city, unit]);
  const handleUnitChange=()=>{
    const newUnit = unit === "metric" ? "imperial" : "metric";
    setUnit(newUnit);
    localStorage.setItem("unit", newUnit);
  }

  return (
    <main className="weather-app">
      <h1>Weather App</h1>
      <div className="weather-controls">
        <label className="city-select-label">
          City
        </label>
        <select
          id="city-select"
          className="city-select"
          value={city}
          onChange={(event) => setCity(event.target.value)}
        >
          <option value="Kathmandu">Kathmandu</option>
          <option value="Pokhara">Pokhara</option>
          <option value="Butwal">Butwal</option>
          <option value="Dhangadi">Dhangadi</option>
          <option value="Mahendranagar">Mahendranagar</option>
          
        </select>

        <div className="unit-toggle" role="group" aria-label="Temperature unit">
          <button
            type="button"
            className={unit === "C" ? "unit-button active" : "unit-button"}
            aria-pressed={unit === "C"}
            onClick={() => setUnit("metric")}
          >
            °C
          </button>
          <button
            type="button"
            className={unit === "F" ? "unit-button active" : "unit-button"}
            aria-pressed={unit === "F"}
            onClick={() => setUnit("imperial")}
          >
            °F
          </button>
        </div>
      </div>

      <h2>
        {weatherData && weatherData.main.temp}°{unit === "metric" ? "C" : "F"}
      </h2>

      <button onClick={handleUnitChange}>
        Toggle Unit to {unit === "metric" ? "Fahrenheit" : "Celsius"}
      </button>
    </main>
  );
}

export default Home