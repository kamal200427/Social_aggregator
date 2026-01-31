import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* App Info */}
        <div className="footer-section">
          <h2 className="footer-title">Social Media Aggregator</h2>
          <p className="footer-text">
            A centralized dashboard to manage and analyze content
            from multiple social media platforms in one place.
          </p>
        </div>

        {/* Navigation */}
        <div className="footer-section">
          <h3 className="footer-heading">Navigation</h3>
          <ul className="footer-links">
            <li><Link to={"/"}>Dashboard</Link></li>
            <li><Link to={"/login"}>Login</Link></li>
            <li><Link to={"/register"}>Register</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-section">
          <h3 className="footer-heading">Support</h3>
          <ul className="footer-links">
            <li>Documentation</li>
            <li>GitHub</li>
            <li>support@socialaggregator.com</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Social Media Aggregator. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
