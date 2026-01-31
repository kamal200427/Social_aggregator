// ./frontend/src/components/PostCard.js
import React from "react";
import "./PostCard.css";
import { useNavigate } from "react-router-dom";

const PostCard = ({ post }) => {
  const isYouTube = post.source === "youtube";
const navigate = useNavigate();
const handleClick = () => {
    navigate(`/player/${post.id}`, { state: { post } });
  };
  const getYouTubeEmbedUrl = (url) => {
     
    try {
      const videoId = new URL(url).searchParams.get("v");
      return `https://www.youtube.com/embed/${videoId}`;
    } catch {
      return null;
    }
  };

  return (
    <div className="post-card" onClick={handleClick}>
      {/* NEW TAG */}
      {post.isNew && (
        <span className="new-tag">NEW</span>
      )}

      <div className="post-header">
        <span className="source">{post.source?.toUpperCase()}</span>
        {post.source_channel && (
          <span className="author">• {post.source_channel}</span>
        )}
      </div>

      <div className="media-container">
        {isYouTube && post.url ? (
          <iframe
            className="media-video"
            src={getYouTubeEmbedUrl(post.url)}
            title={post.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        ) : post.thumbnail ? (
          <img src={post.thumbnail} alt={post.title} className="media-image" />
        ) : null}
      </div>

      <div className="post-title">
        <p>{post.title || "No title available"}</p>
        {post.url && (
          <a href={post.url} target="_blank" rel="noopener noreferrer">
            Watch on YouTube
          </a>
        )}
        {post.timestamp && (
          <p className="timestamp">
            📅 {new Date(post.timestamp).toLocaleString()}
          </p>
        )}
      </div>
    </div>
  );
   const isFacebook = post.source === "facebook";

  const getFacebookEmbedUrl = (url) => {
    try {
      const videoId = new URL(url).searchParams.get("v");
      return `https://www.facebook.com/embed/${videoId}`;
    } catch {
      return null;
    }
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <span className="source">{post.source?.toUpperCase()}</span>
        {post.source_channel && (
          <span className="author">• {post.source_channel}</span>
        )}
      </div>

      <div className="media-container">
        {isFacebook && post.url ? (
          <iframe
            className="media-video"
            src={getFacebookEmbedUrl(post.url)}
            title={post.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        ) : post.thumbnail ? (
          <img src={post.thumbnail} alt={post.title} className="media-image" />
        ) : null}
      </div>

      <div className="post-title">
        <p>{post.title || "No title available"}</p>
        {post.url && (
          <a href={post.url} target="_blank" rel="noopener noreferrer">
            Watch on YouTube
          </a>
        )}
        {post.timestamp && (
          <p className="timestamp">
            📅 {new Date(post.timestamp).toLocaleString()}
          </p>
        )}
      </div>
    </div>
  );
};

export default PostCard;
