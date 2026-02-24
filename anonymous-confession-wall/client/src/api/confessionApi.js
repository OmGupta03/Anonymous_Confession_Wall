import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true,
});

export const fetchAll         = ()          => API.get("/confessions");
export const fetchMine        = ()          => API.get("/confessions/mine");
export const fetchSaved       = ()          => API.get("/confessions/saved");
export const postConfession   = (data)      => API.post("/confessions", data);
export const editConfession   = (id, data)  => API.patch(`/confessions/${id}`, data);
export const deleteConfession = (id, data)  => API.delete(`/confessions/${id}`, { data });
export const reactToPost      = (id, type)  => API.patch(`/confessions/${id}/react`, { type });
export const toggleSave       = (id)        => API.patch(`/confessions/${id}/save`);