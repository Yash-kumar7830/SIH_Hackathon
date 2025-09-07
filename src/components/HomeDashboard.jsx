import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import api from "../services/api";

const navItems = [
  { name: "Profile", icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/></svg>, route: "/profile" },
  { name: "Settings", icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 15v2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.09a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>, route: "/settings" },
  { name: "Notifications", icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>, route: "/notifications" },
  { name: "Logout", icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>, route: "/" },
   { 
    name: "Disaster", 
    icon: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2L2 7h20L12 2z" />
      <path d="M2 7v7c0 5 10 9 10 9s10-4 10-9V7" />
    </svg>, 
    route: "/upload" 
  }
];

const NATURAL_TYPES = ["Flood", "Cyclone", "Earthquake", "Tsunami", "Wildfire", "Storm", "Landslide", "Avalanche"];

const HomeDashboard = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const navigate = useNavigate();

  const heroImages = ["/hero1.jpg", "/hero2.jpg", "/hero3.jpg", "/hero4.jpg"];

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await api.get("/alerts?limit=5");
        setAlerts(res.data.filter(a => NATURAL_TYPES.includes(a.type)));
      } catch (err) {
        console.error("Failed to fetch alerts, using mock", err);
        setAlerts([
          {
            id: 1,
            type: "Flood",
            location: "Kerala, India",
            severity: "high",
            timestamp: "2025-09-06T09:30:00Z",
            image: "",
          },
          {
            id: 2,
            type: "Cyclone",
            location: "Odisha, India",
            severity: "critical",
            timestamp: "2025-09-06T07:15:00Z",
            image: "",
          },
          {
            id: 3,
            type: "Earthquake",
            location: "Delhi, India",
            severity: "medium",
            timestamp: "2025-09-06T06:00:00Z",
            image: "",
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
  }, []);

  // Auto-rotate hero images every 5s
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const handleNav = (route) => {
    if (route === "/login") {
      localStorage.removeItem("auth_token");
    }
    navigate(route);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col">
      {/* Top Bar */}
      <header className="flex items-center justify-between bg-white shadow px-4 py-3 md:px-8">
        <div className="flex items-center gap-2">
          <button className="md:hidden text-gray-500" onClick={() => setSidebarOpen(true)}>
            <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h20M4 12h20M4 18h20"/></svg>
          </button>
          <img src="/logo.png" alt="Logo" className="w-8 h-8 rounded-full" />
          <span className="font-bold text-lg text-blue-700">AlertHub</span>
        </div>
        <div className="flex items-center gap-4">
          {/* View Map Button */}
          <button
            onClick={() => navigate("/citizen-map")}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-2 rounded-xl shadow font-semibold transition duration-200"
            title="View Disaster Map"
          >
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M9 2l6 2v18l-6-2V2z" />
              <path d="M9 2v18M15 4v18" />
            </svg>
            <span className="hidden sm:inline">View Map</span>
          </button>
          {/* Existing nav icons */}
          <div className="hidden md:flex items-center gap-4">
            {navItems.map((item) => (
              <button key={item.name} onClick={() => handleNav(item.route)} className="text-gray-500 hover:text-blue-600">
                {item.icon}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Sidebar Drawer for Mobile */}
      <div
        className={`fixed inset-0 z-40 bg-black bg-opacity-40 transition-opacity ${sidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setSidebarOpen(false)}
      />
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-white shadow-lg flex flex-col py-8 px-4 space-y-8 transition-transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:hidden`}
      >
        <div className="mb-8 flex items-center gap-2">
          <img src="/logo.png" alt="Logo" className="w-10 h-10 rounded-full" />
          <span className="font-bold text-xl text-blue-700">AlertHub</span>
        </div>
        {navItems.map((item) => (
          <button
            key={item.name}
            title={item.name}
            onClick={() => handleNav(item.route)}
            className="group flex items-center gap-3 text-gray-600 hover:text-blue-600 py-2 px-2 rounded transition"
          >
            <span className="w-8 h-8 flex items-center justify-center">{item.icon}</span>
            <span className="text-base group-hover:font-bold">{item.name}</span>
          </button>
        ))}
        {/* View Map Button in Sidebar */}
        <button
          onClick={() => { setSidebarOpen(false); navigate('/CitizenDisasasterApp'); }}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-2 rounded-xl shadow font-semibold transition duration-200 mt-4"
          title="View Disaster Map"
        >
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M9 2l6 2v18l-6-2V2z" />
            <path d="M9 2v18M15 4v18" />
          </svg>
          <span>View Map</span>
        </button>
      </aside>

      {/* ✅ Hero Carousel (added) */}
      <div className="relative w-full h-48 sm:h-64 md:h-80 lg:h-96 overflow-hidden">
        <AnimatePresence>
          <motion.img
            key={heroImages[heroIndex]}
            src={heroImages[heroIndex]}
            alt="Hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full object-cover"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50) {
                // swipe left → next
                setHeroIndex((prev) => (prev + 1) % heroImages.length);
              } else if (info.offset.x > 50) {
                // swipe right → prev
                setHeroIndex((prev) => (prev === 0 ? heroImages.length - 1 : prev - 1));
              }
            }}
          />
        </AnimatePresence>

        {/* Overlay brand text */}
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center px-2 text-center">
          <h1 className="text-lg sm:text-2xl md:text-4xl font-bold text-white drop-shadow">
            AlertHub – Stay Ahead of Disasters
          </h1>
        </div>

        {/* Dots */}
        <div className="absolute bottom-2 sm:bottom-3 w-full flex justify-center gap-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIndex(i)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${i === heroIndex ? "bg-white" : "bg-white/50"}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-2 sm:px-4 py-6">
        {/* Top Alerts */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Natural Disaster Alerts</h2>
            <button className="text-blue-600 text-sm font-medium hover:underline" onClick={() => navigate("/alerts")}>
              View All &rarr;
            </button>
          </div>
          {loading ? (
            <div className="text-gray-500">Loading alerts...</div>
          ) : alerts.length === 0 ? (
            <div className="text-gray-500">No natural disaster alerts found.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {alerts.map((alert) => (
                <div key={alert.id} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">
                  <div className="h-32 w-full bg-gray-200 flex items-center justify-center">
                    <img src={alert.image || "/alert-placeholder.jpg"} alt={alert.type} className="object-cover w-full h-full" />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        alert.severity === "critical"
                          ? "bg-red-600 text-white"
                          : alert.severity === "high"
                          ? "bg-orange-500 text-white"
                          : alert.severity === "medium"
                          ? "bg-yellow-400 text-black"
                          : "bg-blue-400 text-white"
                      }`}>
                        {alert.severity.toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-400">
                        {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{alert.type}</p>
                      <p className="text-sm text-gray-500">{alert.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Alert Videos */}
        <section className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Alert Videos</h2>
            <button className="text-blue-600 text-sm font-medium hover:underline" onClick={() => navigate("/videos")}>
              View All &rarr;
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Example video cards */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">
              <div className="h-32 w-full bg-gray-200 flex items-center justify-center">
                <img src="/video-placeholder.jpg" alt="Alert Video" className="object-cover w-full h-full" />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 rounded bg-red-600 text-white text-xs font-bold">LIVE</span>
                  <span className="text-xs text-gray-400">5 min ago</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Severe Weather Coverage</p>
                  <p className="text-sm text-gray-500">Storm Approaching Metro Area</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">
              <div className="h-32 w-full bg-gray-200 flex items-center justify-center">
                <img src="/video-placeholder.jpg" alt="Alert Video" className="object-cover w-full h-full" />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 rounded bg-pink-600 text-white text-xs font-bold">BREAKING</span>
                  <span className="text-xs text-gray-400">12 min ago</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Cyclone Emergency</p>
                  <p className="text-sm text-gray-500">Evacuation Updates</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">
              <div className="h-32 w-full bg-gray-200 flex items-center justify-center">
                <img src="/video-placeholder.jpg" alt="Alert Video" className="object-cover w-full h-full" />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 rounded bg-green-600 text-white text-xs font-bold">INFO</span>
                  <span className="text-xs text-gray-400">25 min ago</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Flood Safety Tips</p>
                  <p className="text-sm text-gray-500">How to Stay Safe</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomeDashboard;

