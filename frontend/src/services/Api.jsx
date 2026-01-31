// ./frontend/src/services/api.js

import axios from "axios";

// Base URL of your FastAPI backend
const API_BASE_URL = "http://localhost:8000/api";

/*
 * Fetch all posts from backend.
 * Optionally, filter by social media platform.
 * @param {string} source - 'youtube', 'twitter', 'facebook', 'linkedin', 'instagram', or 'all'
 * @returns Array of post objects
 */
// source = "all", channel_id = null
export const GetPosts = async () => {
  try {
    let url = `${API_BASE_URL}/posts`;
    // const params = [];
    // if (source && source !== "all") params.push(`source=${source}`);
    // if (channel_id) params.push(`channel_id=${channel_id}`);
    // if (params.length > 0) url += `?${params.join("&")}`;

    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching posts from API:", error);
    return [];
  }
};
