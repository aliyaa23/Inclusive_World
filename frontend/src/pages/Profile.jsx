import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../api";

export default function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    getProfile(token)
      .then((res) => {
        setUser(res.data);
      })
      .catch((err) => {
        console.error("Invalid token or error fetching profile", err);
        localStorage.removeItem("token");
        navigate("/login");
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return user ? (
    <div className="flex flex-col items-center pt-10">
      <h2 className="text-2xl font-bold mb-6">Welcome, {user.username}!</h2>
      <button
        onClick={handleLogout}
        className="bg-red-600 text-white py-2 px-6 rounded hover:bg-red-700 border-gray-300 dark:border-purple-600"
      >
        Logout
      </button>
    </div>
  ) : (
    <p className="text-center pt-10">Loading...</p>
  );
}
