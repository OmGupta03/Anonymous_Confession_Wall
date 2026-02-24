import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const API = axios.create({ baseURL: BASE, withCredentials: true });

export const loginWithGoogle = () => { window.location.href = `${BASE}/auth/google`; };
export const getMe           = ()  => API.get("/auth/me");
export const logoutApi       = ()  => API.get("/auth/logout");