
import React, { useEffect, useState } from "react";

// Read API key from .env
const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_KEY;

const WeatherApp = () => {
  const [weather, setWeather] = useState(null);
  const [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Get user location (always asks on reload/login)
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      (err) => {
        console.error("Location error:", err);
        // ❌ Not saving this permanently, just fallback
        setCoords({
          lat: 28.6139, // Delhi lat
          lng: 77.2090, // Delhi lon
        });
      },
      { enableHighAccuracy: true }
    );
  }, []);

  // Fetch weather data
  useEffect(() => {
    if (!coords || !WEATHER_API_KEY) return;

    const fetchWeather = async () => {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${coords.lat}&lon=${coords.lng}&appid=${WEATHER_API_KEY}&units=metric`
        );
        const data = await res.json();

        if (data.cod !== 200) {
          throw new Error(data.message || "Failed to fetch weather");
        }

        setWeather(data);
      } catch (err) {
        console.error("Weather fetch failed:", err);
        setError("Unable to fetch weather data.");
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [coords]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700 text-white">
      <div className="backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl p-8 w-[90%] max-w-md text-center">
        {loading ? (
          <p className="animate-pulse">Fetching weather...</p>
        ) : error ? (
          <p className="text-red-300">{error}</p>
        ) : weather ? (
          <>
            <h2 className="text-2xl font-bold mb-2">{weather.name}</h2>
            <p className="text-5xl">{Math.round(weather.main.temp)}°C</p>
            <p className="capitalize">{weather.weather[0].description}</p>
          </>
        ) : (
          <p>No weather data</p>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;
