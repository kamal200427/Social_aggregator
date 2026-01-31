// ./frontend/src/App.js
import React, { useState, useEffect } from "react";
import { GetPosts } from "../services/Api";
import PostCard from "./PostCard";
import UrlInputForm from './UrlInputForm'
import "./PostCard.css";
import Navbar from "./Navber";

const PLATFORMS = ["all", "youtube"];

function Body() {
  const isNewVideo = (date) => {
  const uploaded = new Date(date);
  const today = new Date();
  const diffDays = (today - uploaded) / (1000 * 60 * 60 * 24);
  return diffDays <= 7; // NEW for 7 days
};

  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [channelFilter, setChannelFilter] = useState(null);

  useEffect(() => {
    fetchAllPosts();
  }, []);

  const fetchAllPosts = async () => {
    setLoading(true);
    try {
      const data = await GetPosts();
      const formatted = Array.isArray(data) ? data : [data];
      setPosts(formatted);
    } catch (error) {
      console.error("❌ Error fetching posts:", error);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFetchSuccess = (responseData) => {
    console.log("✅ Received fetch success:", responseData);

    const newVideos = responseData?.videos || [];
    if (newVideos.length > 0) {
      // 🧩 Normalize structure for React display
      const mappedVideos = newVideos.map((v) => ({
        id: v.video_id || v.id,
        title: v.title,
        description: v.description,
        url: v.video_url || `https://www.youtube.com/watch?v=${v.video_id}`,
        thumbnail: v.thumbnail_url,
        source: "youtube",
        source_channel: v.source_channel || v.channel_id || v.channel_url,
        timestamp: v.published_at || new Date().toISOString(),
      }));

      // Immediately add to UI
      setPosts((prev) => [...mappedVideos, ...prev]);

      // Auto-filter for same channel
      const channelId = mappedVideos[0].source_channel;
      if (channelId) {
        setChannelFilter(channelId);
      }
    } else {
      console.warn("⚠️ No videos returned from backend.");
    }

    // ⏳ Wait and re-fetch until backend has saved posts
 fetchAllPosts();

  };

  const safePosts = Array.isArray(posts)
  ? posts.map((post) => ({
      ...post,
      isNew: isNewVideo(post.timestamp),
    }))
  : [];

  const filteredByPlatform =
    filter === "all" ? safePosts : safePosts.filter((p) => p.source === filter);

  const filteredPosts = channelFilter
    ? filteredByPlatform.filter((p) => p.source_channel === channelFilter)
    : filteredByPlatform;

  return (
    

    <div className="App">
      <UrlInputForm onFetchSuccess={handleFetchSuccess} />

      {channelFilter && (
        <h2 style={{ marginTop: "1rem", color: "#00bcd4" }}>
          🎥 Showing videos from channel: <strong>{channelFilter}</strong>
        </h2>
      )}

       

      {loading ? (
        <p>Loading posts...</p>
      ) : filteredPosts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        <div className="posts-grid">
          {filteredPosts.map((post, index) => (
             
            <PostCard
              key={`${post.source}-${post.id || index}`}
              post={post}
            />
    
          ))}
        </div>
      )}
    </div>
    
  );
}

export default Body;
