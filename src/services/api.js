import axios from "axios";

// ✅ Existing backend base URL
const API_BASE_URL = "http://localhost:8000";

// OpenWeather Base URL
const WEATHER_API_URL = "https://api.openweathermap.org/data/2.5";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Attach JWT if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");
  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
});

// --- Mock fallback (keep your existing mock) ---
const mockApi = {
  post: async (url, data) => {
    console.log(`[MOCK POST] ${url}`, data);

    if (url === "/auth/login") {
      const { phone } = data;
      if (phone) {
        return {
          data: {
            token: "mock-jwt-token",
            user: { phone, name: "Demo User" },
          },
        };
      } else {
        throw new Error("Phone number required");
      }
    }

    if (url === "/media/upload") {
      return { data: { mediaUrl: "https://example.com/media.jpg" } };
    }

    if (url === "/reports") {
      return { data: { success: true, report: data } };
    }

    return { data: {} };
  },

  get: async (url) => {
    console.log(`[MOCK GET] ${url}`);

    if (url.startsWith("/alerts")) {
      return {
        data: [
          {
            id: 1,
            type: "Flood",
            location: "Kerala, India",
            severity: "high",
            lat: 10.8505,
            lng: 76.2711,
            timestamp: new Date().toISOString(),
          },
          {
            id: 2,
            type: "Cyclone",
            location: "Odisha, India",
            severity: "critical",
            lat: 20.9517,
            lng: 85.0985,
            timestamp: new Date().toISOString(),
          },
        ],
      };
    }

    if (url.startsWith("/reports")) {
      return {
        data: [
          {
            id: 1,
            type: "Flood",
            location: "Kerala, India",
            severity: "high",
            lat: 10.8505,
            lng: 76.2711,
            timestamp: new Date().toISOString(),
          },
          {
            id: 2,
            type: "Cyclone",
            location: "Odisha, India",
            severity: "critical",
            lat: 20.9517,
            lng: 85.0985,
            timestamp: new Date().toISOString(),
          },
        ],
      };
    }

    return { data: [] };
  },
};

// --- Safe wrapper: real API with fallback ---
const safeApi = {
  get: async (url) => {
    try {
      return await api.get(url);
    } catch (err) {
      console.warn("API GET failed, using mock:", err.message);
      return mockApi.get(url);
    }
  },
  post: async (url, data, config) => {
    try {
      return await api.post(url, data, config);
    } catch (err) {
      console.warn("API POST failed, using mock:", err.message);
      return mockApi.post(url, data);
    }
  },

  // ✅ NEW: Weather API methods (OpenWeather)
  getWeatherByCoords: async (lat, lon, apiKey) => {
    try {
      const res = await axios.get(`${WEATHER_API_URL}/weather`, {
        params: { lat, lon, appid: apiKey, units: "metric" },
      });
      return res.data;
    } catch (err) {
      console.error("Weather API error:", err.message);
      throw err;
    }
  },

  getWeatherByCity: async (city, apiKey) => {
    try {
      const res = await axios.get(`${WEATHER_API_URL}/weather`, {
        params: { q: city, appid: apiKey, units: "metric" },
      });
      return res.data;
    } catch (err) {
      console.error("Weather API error:", err.message);
      throw err;
    }
  },
};

export default safeApi;
