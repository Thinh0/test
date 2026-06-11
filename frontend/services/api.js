import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5174/api";

// shared Axios client for every protected backend request
const api = axios.create({baseURL: API_BASE_URL});

// attach the saved jwt so the backend can authorize user API calls
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {config.headers.Authorization = `Bearer ${token}`;}

    return config;
  }
);

export default api;
