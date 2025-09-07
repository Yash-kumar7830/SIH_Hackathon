import React, { useState, useEffect } from "react";
import api from "../services/api";

const ProfileDashboard = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    photo: null,
  });
  const [preview, setPreview] = useState(null);
  const [saved, setSaved] = useState(false);
  const [reports, setReports] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    const storedProfile = localStorage.getItem("profile");
    const storedReports = localStorage.getItem("reports");

    if (storedProfile) {
      const parsed = JSON.parse(storedProfile);
      setProfile(parsed);
      setPreview(parsed.photoPreview || null);
      setSaved(true);
    }
    if (storedReports) {
      setReports(JSON.parse(storedReports));
    }
  }, []);

  // Save profile
  const handleSubmit = async (e) => {
    e.preventDefault();

    const profileData = {
      ...profile,
      photoPreview: preview,
    };

    // store in localStorage
    localStorage.setItem("profile", JSON.stringify(profileData));
    setSaved(true);

    try {
      const data = new FormData();
      data.append("name", profile.name);
      data.append("email", profile.email);
      data.append("phone", profile.phone);
      if (profile.photo) {
        data.append("photo", profile.photo);
      }

      await api.post("/profile", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    } catch (err) {
      console.error("Profile save error:", err);
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfile({ ...profile, photo: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // Add fake report to test
  const addReport = () => {
    const newReport = {
      id: Date.now(),
      type: "Flood",
      severity: "High",
      date: new Date().toLocaleString(),
    };
    const updatedReports = [...reports, newReport];
    setReports(updatedReports);
    localStorage.setItem("reports", JSON.stringify(updatedReports));
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-6 px-4 relative overflow-hidden">
      {/* Stylish Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-blue-100 via-white to-pink-100"></div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#93c5fd,transparent_60%),radial-gradient(circle_at_bottom_right,#fda4af,transparent_60%)]"></div>
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:50px_50px] opacity-40"></div>

      {/* Logo */}
      <div className="flex items-center gap-2 mb-8">
        <img src="/logo.png" alt="Logo" className="w-10 h-10 rounded-full shadow" />
        <span className="text-2xl font-bold text-blue-700">AlertHub</span>
      </div>

      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-gray-200">
        {!saved ? (
          <>
            <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
              👤 Create Your Profile
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Photo */}
              <div className="flex flex-col items-center">
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoUpload}
                  />
                  <div className="w-24 h-24 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                    {preview ? (
                      <img src={preview} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-gray-400">Upload</span>
                    )}
                  </div>
                </label>
                <p className="text-xs text-gray-500 mt-1">Tap to upload</p>
              </div>

              {/* Name */}
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />

              {/* Email */}
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                placeholder="example@mail.com"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />

              {/* Phone */}
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold shadow-lg transition duration-200"
              >
                Save Profile
              </button>
            </form>
          </>
        ) : (
          <>
            <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">
              Profile Dashboard
            </h2>

            {/* Profile Summary */}
            <div className="flex flex-col items-center mb-6">
              <img
                src={preview || "/default-avatar.png"}
                alt="Profile"
                className="w-24 h-24 rounded-full shadow-lg border"
              />
              <h3 className="mt-3 font-bold text-lg">{profile.name}</h3>
              <p className="text-gray-600 text-sm">{profile.email}</p>
              <p className="text-gray-500 text-sm">{profile.phone}</p>
            </div>

            {/* Reports Section */}
            <div className="space-y-3">
              <div className="p-4 rounded-lg bg-gradient-to-r from-indigo-50 to-purple-50 shadow-sm border">
                <h4 className="font-semibold text-gray-800 mb-2">📊 Your Reports</h4>
                {reports.length === 0 ? (
                  <p className="text-sm text-gray-600">No disaster reports uploaded yet.</p>
                ) : (
                  <ul className="space-y-2">
                    {reports.map((r) => (
                      <li
                        key={r.id}
                        className="p-2 rounded-lg bg-white shadow border flex justify-between text-sm"
                      >
                        <span>{r.type} ({r.severity})</span>
                        <span className="text-gray-500">{r.date}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <button
                  onClick={addReport}
                  className="mt-3 w-full py-2 rounded-lg bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold shadow hover:opacity-90"
                >
                  ➕ Add Report
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProfileDashboard;
