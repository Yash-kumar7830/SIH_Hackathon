import React, { useState, useEffect } from "react";

const initialSettings = {
  notifications: true,
  darkMode: false,
  locationAccess: true,
  autoSync: true,
};

const Settings = () => {
  const [settings, setSettings] = useState(initialSettings);
  const [location, setLocation] = useState(null);

  // Dark mode effect
  useEffect(() => {
    if (settings.darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [settings.darkMode]);

  // Location access effect
  useEffect(() => {
    if (settings.locationAccess && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation(pos.coords),
        () => setLocation(null)
      );
    } else {
      setLocation(null);
    }
  }, [settings.locationAccess]);

  // Auto sync effect (demo)
  useEffect(() => {
    let interval;
    if (settings.autoSync) {
      interval = setInterval(() => {
        // Simulate sync
        console.log("Auto-syncing data...");
      }, 60000);
    }
    return () => clearInterval(interval);
  }, [settings.autoSync]);

  // Notification effect (demo)
  useEffect(() => {
    if (settings.notifications && "Notification" in window) {
      Notification.requestPermission();
    }
  }, [settings.notifications]);

  const handleToggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-500">
      <div className="max-w-md w-full bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-8 border border-gray-200 dark:border-gray-800">
        <h2 className="text-3xl font-extrabold text-blue-700 dark:text-purple-400 mb-8 flex items-center gap-3">
          <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M12 15v2"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.09a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
          Settings
        </h2>
        <div className="space-y-8">
          {/* Notifications */}
          <div className="flex items-center justify-between">
            <span className="font-semibold text-gray-700 dark:text-gray-200">Notifications</span>
            <button
              onClick={() => handleToggle("notifications")}
              className={`w-14 h-7 flex items-center rounded-full p-1 transition-colors duration-300 shadow-inner ${
                settings.notifications ? "bg-gradient-to-r from-blue-500 to-blue-700" : "bg-gray-300 dark:bg-gray-700"
              }`}
              aria-label="Toggle Notifications"
            >
              <span
                className={`bg-white dark:bg-gray-800 w-6 h-6 rounded-full shadow transform transition-transform duration-300 ${
                  settings.notifications ? "translate-x-7" : ""
                }`}
              />
            </button>
          </div>
          {/* Dark Mode */}
          <div className="flex items-center justify-between">
            <span className="font-semibold text-gray-700 dark:text-gray-200">Dark Mode</span>
            <button
              onClick={() => handleToggle("darkMode")}
              className={`w-14 h-7 flex items-center rounded-full p-1 transition-colors duration-300 shadow-inner ${
                settings.darkMode ? "bg-gradient-to-r from-purple-500 to-gray-900" : "bg-gray-300 dark:bg-gray-700"
              }`}
              aria-label="Toggle Dark Mode"
            >
              <span
                className={`bg-white dark:bg-gray-800 w-6 h-6 rounded-full shadow transform transition-transform duration-300 ${
                  settings.darkMode ? "translate-x-7" : ""
                }`}
              />
            </button>
          </div>
          {/* Location Access */}
          <div className="flex items-center justify-between">
            <span className="font-semibold text-gray-700 dark:text-gray-200">Location Access</span>
            <button
              onClick={() => handleToggle("locationAccess")}
              className={`w-14 h-7 flex items-center rounded-full p-1 transition-colors duration-300 shadow-inner ${
                settings.locationAccess ? "bg-gradient-to-r from-green-500 to-green-700" : "bg-gray-300 dark:bg-gray-700"
              }`}
              aria-label="Toggle Location Access"
            >
              <span
                className={`bg-white dark:bg-gray-800 w-6 h-6 rounded-full shadow transform transition-transform duration-300 ${
                  settings.locationAccess ? "translate-x-7" : ""
                }`}
              />
            </button>
          </div>
          {/* Auto Sync */}
          <div className="flex items-center justify-between">
            <span className="font-semibold text-gray-700 dark:text-gray-200">Auto Sync</span>
            <button
              onClick={() => handleToggle("autoSync")}
              className={`w-14 h-7 flex items-center rounded-full p-1 transition-colors duration-300 shadow-inner ${
                settings.autoSync ? "bg-gradient-to-r from-pink-500 to-pink-700" : "bg-gray-300 dark:bg-gray-700"
              }`}
              aria-label="Toggle Auto Sync"
            >
              <span
                className={`bg-white dark:bg-gray-800 w-6 h-6 rounded-full shadow transform transition-transform duration-300 ${
                  settings.autoSync ? "translate-x-7" : ""
                }`}
              />
            </button>
          </div>
        </div>
        {/* Location Info */}
        {settings.locationAccess && location && (
          <div className="mt-8 text-sm text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
            <span className="font-semibold">Your Location:</span>
            <div>Latitude: {location.latitude}</div>
            <div>Longitude: {location.longitude}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;