import React, { useState } from "react";
import { Routes, Route, Navigate, Router} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/home";
import Login from "./components/login";
import Dashboard from "./components/dashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    
    <div className="min-h-screen bg-gray-50">
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/dashboard"element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" replace />
          }
        />
        <Route
          path="/login"element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />
      </Routes>
  
  </div>
);
}

export default App;