import React, { useState } from "react";
import "./Navber.css";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [open, setOpen] = useState(false);
 const handleLogout = () => {
    localStorage.removeItem("user");
    setOpen(false);
    navigate("/login");
  };
  return (
    <nav className="navbar">
      {/* Left: Heading */}
      <h1 className="navbar-title">
        Social Media Aggregator Dashboard
      </h1>

      {/* Right: Buttons */}
      <div className="navbar-actions">
         {!user ? (
          <>
        <button className="btn login-btn"> <Link to={"/login"}>
        Login</Link> </button>
        <button className="btn register-btn"> <Link to={"/register"}>Register</Link></button>
        </>
        ) : (
          <div className="user-menu">
            <div
              className="user-icon"
              onClick={() => setOpen(!open)}
            >
              👤
            <p className="name">Welcome {user.name}</p>
              </div>
               {open && (
              <div className="user-dropdown">
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Username:</strong> {user.username}</p>

                <button
                  className="logout-btn"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
             </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
