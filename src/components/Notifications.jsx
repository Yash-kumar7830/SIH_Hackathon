import React, { useState } from "react";

const demoNotifications = [
  {
    id: 1,
    title: "Flood Alert",
    message: "Heavy rainfall expected in your area. Stay safe and avoid low-lying regions.",
    time: "2 min ago",
    type: "warning",
  },
  {
    id: 2,
    title: "System Update",
    message: "Your dashboard has been updated with new features.",
    time: "1 hour ago",
    type: "info",
  },
  {
    id: 3,
    title: "Wildfire Nearby",
    message: "A wildfire has been reported 5km from your location.",
    time: "Yesterday",
    type: "danger",
  },
];

const typeColors = {
  info: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200",
  warning: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  danger: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200",
};

const Notifications = () => {
  const [notifications, setNotifications] = useState(demoNotifications);

  const handleClear = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-500">
      <div className="max-w-lg w-full bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-8 border border-gray-200 dark:border-gray-800">
        <h2 className="text-2xl font-bold text-blue-700 dark:text-purple-400 mb-6 flex items-center gap-2">
          <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M13 16h-1v-4h-1m1-4h.01"/>
            <circle cx="12" cy="12" r="10"/>
          </svg>
          Notifications
        </h2>
        <div className="space-y-4">
          {notifications.length === 0 ? (
            <div className="text-center text-gray-500 dark:text-gray-400 py-8">
              No notifications.
            </div>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                className={`rounded-xl p-4 shadow flex flex-col gap-2 ${typeColors[n.type]}`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold">{n.title}</span>
                  <span className="text-xs opacity-70">{n.time}</span>
                </div>
                <div className="text-sm">{n.message}</div>
                <button
                  onClick={() => handleClear(n.id)}
                  className="self-end mt-2 px-3 py-1 text-xs rounded bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
                >
                  Dismiss
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;   