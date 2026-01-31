import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const Login = () => {
    const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
const navigate=useNavigate()
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
   
  const handleSubmit = async(e) => {
    e.preventDefault();
    setError("");
    console.log("Login Data:", formData);
    try{
    const response= await axios.post("http://127.0.0.1:8000/api/login",formData)
    console.log(response.massage);
    // ✅ store full user object
localStorage.setItem(
  "user",
  JSON.stringify(response.data.user)
);
    navigate("/")
    }catch(err){
        if (err.response?.status === 409) {
    setError("User already exists. Please login.");
  } else if (err.response?.status === 401) {
    setError("Invalid username or password");
  } else {
    setError("Something went wrong");
  }
    }
    
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="login-title">Login</h2>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit"   className="login-button">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
