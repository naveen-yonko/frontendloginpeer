import axios from "axios";

const API = axios.create({ baseURL: import.meta.env.VITE_API_URL });

export const signup = (data) => API.post("/api/auth/signup", data);
export const login  = (data) => API.post("/api/auth/login", data);
export const googleLogin = () => {
  window.location.href = `${import.meta.env.VITE_API_URL}/api/auth/google`;
};
export const getMe = () =>
  API.get("/api/auth/me", {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });
  