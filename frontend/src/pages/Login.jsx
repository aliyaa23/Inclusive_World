import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser({ username, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify({ username }));
      navigate("/profile");
    } catch (err) {
      alert("Invalid login");
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col items-center pt-10">
      <h2 className="text-2xl font-bold mb-6">Login</h2>
      <form
        onSubmit={handleLogin}
        className="flex flex-col gap-4 w-72 dark:bg-gray-900"
      >
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          className="border px-3 py-2 rounded dark:text-white dark:border-purple-300"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="border px-3 py-2 rounded dark:text-white dark:border-purple-300"
          required
        />
        <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Login
        </button>
      </form>
    </div>
  );
}
