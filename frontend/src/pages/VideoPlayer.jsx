import React, { useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import YouTube from "react-youtube";
import "./VideoPlayer.css";

const VideoPlayer = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const ytPlayerRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolume] = useState(50);

  const post = location.state?.post;
  if (!post) return <p>No video data found.</p>;

  // ---------- YouTube ID ----------
  const getYouTubeId = (url) => {
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const videoId = getYouTubeId(post.url);
  const isYouTube = post.source === "youtube" && videoId;

  // ---------- Controls ----------
  const skipBack = () => {
    if (isYouTube && ytPlayerRef.current) {
      ytPlayerRef.current.seekTo(
        ytPlayerRef.current.getCurrentTime() - 5,
        true
      );
    } else if (videoRef.current) {
      videoRef.current.currentTime -= 5;
    }
  };

  const skipForward = () => {
    if (isYouTube && ytPlayerRef.current) {
      ytPlayerRef.current.seekTo(
        ytPlayerRef.current.getCurrentTime() + 5,
        true
      );
    } else if (videoRef.current) {
      videoRef.current.currentTime += 5;
    }
  };

  const togglePlay = () => {
    if (isYouTube && ytPlayerRef.current) {
      isPlaying
        ? ytPlayerRef.current.pauseVideo()
        : ytPlayerRef.current.playVideo();
    } else if (videoRef.current) {
      isPlaying
        ? videoRef.current.pause()
        : videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const changeVolume = (e) => {
    const v = Number(e.target.value);
    setVolume(v);

    if (isYouTube && ytPlayerRef.current) {
      ytPlayerRef.current.setVolume(v);
    } else if (videoRef.current) {
      videoRef.current.volume = v / 100;
    }
  };

  return (
    <div className="media-player-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ⬅ Back
      </button>

      <h2 className="media-title">{post.title}</h2>

      <div className="player-container">
        {isYouTube ? (
          <YouTube
            videoId={videoId}
            opts={{ width: "100%", height: "500" }}
            onReady={(e) => {
              ytPlayerRef.current = e.target;
              e.target.setVolume(volume);
            }}
          />
        ) : (
          <video
            ref={videoRef}
            src={post.url}
            controls={false}
            autoPlay
          />
        )}
      </div>

      {/* 🎛 CUSTOM CONTROLS */}
      <div className="custom-controls">
        <button onClick={skipBack}>⏪ −5s</button>
        <button onClick={togglePlay}>
          {isPlaying ? "⏸ Pause" : "▶️ Play"}
        </button>
        <button onClick={skipForward}>⏩ +5s</button>

        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={changeVolume}
        />
      </div>

      <p className="media-description">{post.description}</p>
    </div>
  );
};

export default VideoPlayer;
