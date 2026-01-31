import React from "react";
import { useNavigate } from "react-router-dom";
import "./NotFound.css";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="notfound-container">
      <div className="error-code">404</div>

      <div className="emoji">🚫</div>

      <h2>Page Not Found</h2>
      <p>
        Oops! The page you are looking for doesn’t exist or was moved.
      </p>

      <button className="home-btn" onClick={() => navigate("/")}>
        Go Back Home
      </button>
    </div>
  );
};

export default NotFound;
