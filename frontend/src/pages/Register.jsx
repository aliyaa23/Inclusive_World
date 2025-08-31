import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api";

export default function Register() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await registerUser({ username: user, password: pass });
      alert("Registration successful! Please log in.");
      navigate("/login");
    } catch (err) {
      alert("Registration failed.");
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col items-center pt-10">
      <h2 className="text-2xl font-bold mb-6">Signup</h2>
      <form
        onSubmit={handleRegister}
        className="flex flex-col gap-4 w-72 dark:text-gray-900"
      >
        <input
          value={user}
          onChange={(e) => setUser(e.target.value)}
          placeholder="Username"
          className="border px-3 py-2 rounded dark:text-white dark:border-purple-300"
          required
        />
        <input
          type="password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="Password"
          className="border px-3 py-2 rounded dark:text-white dark:border-purple-300"
          required
        />
        <button className="bg-green-600 text-white py-2 rounded hover:bg-green-700">
          Create Account
        </button>
      </form>
    </div>
  );
}
