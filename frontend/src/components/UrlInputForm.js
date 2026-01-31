// ./frontend/src/components/UrlInputForm.js
import React, { useState } from "react";
import axios from "axios";
import "./UrlInputForm.css";

const UrlInputForm = ({ onFetchSuccess }) => {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedUrl = url.trim();

    if (!trimmedUrl) {
      setError("Please enter a valid YouTube video or channel URL.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      console.log("🚀 Sending URL to backend:", trimmedUrl);
      const response = await axios.post("http://localhost:8000/api/fetch_from_url", {
        url: trimmedUrl,
      });

      console.log("✅ Backend response received:", response.data);

      // ✅ Notify parent to refresh posts for the same channel
      if (onFetchSuccess && response.data) {
        onFetchSuccess(response.data);
      }

      // ✅ Clear input field after successful fetch
      setUrl("");
    } catch (err) {
      console.error("❌ Error fetching data:", err);
      setError(
        err.response?.data?.detail ||
          "Could not fetch posts. Please check the URL or try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="url-input-form">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Paste YouTube video or channel URL here..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Fetching..." : "Submit"}
        </button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default UrlInputForm;
