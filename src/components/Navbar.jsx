import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between">
      <div className="font-semibold text-lg">
        <Link to="/">MyApp</Link>
      </div>
      <div className="space-x-4">
        <Link to="/">Home</Link>
        {isLoggedIn && <Link to="/dashboard">Dashboard</Link>}
        {isLoggedIn ? (
          <button
            onClick={() => setIsLoggedIn(false)}
            className="bg-red-500 px-3 py-1 rounded"
          >
            Logout
          </button>
        ) : (
          <Link to="/login" className="bg-green-500 px-3 py-1 rounded"
          >
            Login
          </Link>
        )}
        
      </div>
    </nav>
  );
};

export default Navbar;