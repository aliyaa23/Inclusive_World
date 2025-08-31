import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

function Navbar({ toggleTheme, isDarkMode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100">
      <div className="flex items-center gap-3">
        <img src="/src/assets/logo.png" alt="PrimeOra Logo" className="w-10 h-10" />
        <h1 className="text-2xl font-bold">PrimeOra</h1>
      </div>

      <div className="flex items-center gap-6">
        <Link to="/" className="hover:underline">Home</Link>

        {isLoggedIn ? (
          <>
            <Link to="/profile" className="hover:underline">Profile</Link>
            <button onClick={handleLogout} className="hover:underline text-red-500">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:underline">Login</Link>
            <Link to="/register" className="hover:underline">Signup</Link>
          </>
        )}

        <button
          onClick={toggleTheme}
          id="theme-toggle"
          className="py-1.5 px-4 border border-gray-600 dark:border-purple-300 rounded hover:bg-gray-100 dark:hover:bg-gray-600"
        >
          {isDarkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
