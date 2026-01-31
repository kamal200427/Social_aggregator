import React from 'react'
import Navbar from './components/Navber'
import {Routes,Route} from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Body from './components/Body'
import Footer from './components/Footer'
import VideoPlayer from './pages/VideoPlayer'
import NotFound from './pages/NotFound'
const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Body />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/player/:id" element={<VideoPlayer />} />
        {/* 🚫 Catch-all route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
