
import React, { useState } from "react";
import api from "../services/api";

const DISASTER_TYPES = [
  "Flood",
  "Cyclone",
  "Earthquake",
  "Tsunami",
  "Wildfire",
  "Storm",
  "Landslide",
  "Avalanche",
  "Forest-fire",
  "Drought",
  "Volcanic Eruption",
  "Heatwave",
  "Coldwave",
  "Hailstorm",
  "Tornado",
  "Other",  
];

const SEVERITY_LEVELS = ["Low", "Medium", "High", "Critical"];

const UploadDisaster = () => {
  const [disasterType, setDisasterType] = useState("");
  const [severity, setSeverity] = useState("");
  const [description, setDescription] = useState("");
  const [recordedVideo, setRecordedVideo] = useState(null);
  const [preview, setPreview] = useState(null);
  const [location, setLocation] = useState(null);
  const [timestamp, setTimestamp] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const getLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) reject("Geolocation not supported");
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve(pos.coords),
        (err) => reject(err),
        { enableHighAccuracy: true }
      );
    });
  };

  const handleRecordVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      const mediaRecorder = new MediaRecorder(stream);
      let chunks = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(chunks, { type: "video/mp4" });
        const url = URL.createObjectURL(blob);
        setRecordedVideo(blob);
        setPreview(url);
        stream.getTracks().forEach((track) => track.stop());

        try {
          const coords = await getLocation();
          setLocation({ lat: coords.latitude, lng: coords.longitude });
        } catch (err) {
          console.error("Location error:", err);
        }

        setTimestamp(new Date().toISOString());
      };

      mediaRecorder.start();
      alert("🎥 Recording started. Click OK to stop when ready.");
      setTimeout(() => mediaRecorder.stop(), 10000);
    } catch (err) {
      console.error("Camera access failed:", err);
      alert("Could not access camera.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!recordedVideo) {
      setMessage("❌ Please record a video first.");
      return;
    }
    if (description.trim().split(/\s+/).length > 30) {
      setMessage("❌ Description must be 30 words or less.");
      return;
    }

    setUploading(true);
    setMessage("");

    try {
      const data = new FormData();
      data.append("type", disasterType);
      data.append("severity", severity);
      data.append("description", description);
      data.append("video", recordedVideo);

      if (location) {
        data.append("lat", location.lat);
        data.append("lng", location.lng);
      }
      if (timestamp) {
        data.append("timestamp", timestamp);
      }

      const res = await api.post("/disasters", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        setMessage("✅ Disaster report submitted successfully!");
      } else {
        setMessage("❌ Report rejected by backend validation.");
      }

      setDisasterType("");
      setSeverity("");
      setDescription("");
      setRecordedVideo(null);
      setPreview(null);
      setLocation(null);
      setTimestamp(null);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to upload report.");
    } finally {
      setUploading(false);
    }
  };

  const wordCount = description.trim() ? description.trim().split(/\s+/).length : 0;

  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 py-6 bg-gradient-to-br from-gray-50 to-gray-100">
      {/* background grid */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="w-full max-w-md backdrop-blur-lg bg-white/80 rounded-2xl shadow-2xl p-6 border border-gray-200">
        <h2 className="text-2xl font-extrabold text-center text-red-600 mb-6 drop-shadow-sm">
          🚨 Report Disaster
        </h2>

        {message && (
          <div
            className={`mb-4 p-3 rounded-lg text-center font-medium ${
              message.startsWith("✅")
                ? "bg-green-100 text-green-700 border border-green-300"
                : "bg-red-100 text-red-700 border border-red-300"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Disaster Type */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-gray-700">
              Disaster Type
            </label>
            <select
              value={disasterType}
              onChange={(e) => setDisasterType(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none bg-white shadow-sm"
              required
            >
              <option value="">Select Disaster Type</option>
              {DISASTER_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Severity */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-gray-700">
              Severity
            </label>
            <select
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none bg-white shadow-sm"
              required
            >
              <option value="">Select Severity</option>
              {SEVERITY_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-gray-700">
              Short Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe in 30 words max..."
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none bg-white shadow-sm"
              rows="2"
              required
            />
            <p
              className={`text-xs mt-1 text-right ${
                wordCount > 30 ? "text-red-600 font-semibold" : "text-gray-500"
              }`}
            >
              {wordCount}/30 words
            </p>
          </div>

          {/* Record Video */}
          <button
            type="button"
            onClick={handleRecordVideo}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold shadow-lg transition duration-200"
          >
            🎥 Record Video
          </button>

          {/* Video Preview */}
          {preview && (
            <div className="mt-3">
              <video
                src={preview}
                controls
                className="w-full rounded-xl shadow-lg border border-gray-300"
              />
            </div>
          )}

          {/* Auto Fetched Info */}
          {location && (
            <p className="text-sm text-gray-600 mt-2 text-center">
              📍 Location: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
            </p>
          )}
          {timestamp && (
            <p className="text-sm text-gray-600 mt-1 text-center">
              🕒 Time: {new Date(timestamp).toLocaleString()}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={uploading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold shadow-lg transition duration-200"
          >
            {uploading ? "Uploading..." : "Submit Report"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadDisaster;
