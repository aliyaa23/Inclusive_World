import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api", // Backend URL
  withCredentials: false,
});

export const registerUser = (userData) => API.post("/users/register", userData);
export const loginUser = (userData) => API.post("/users/login", userData);

export const getProfile = (token) =>
    API.get("/users/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  