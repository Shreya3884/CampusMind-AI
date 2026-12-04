
import axios from "axios";

// Create Axios instance
const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api",
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    // Get authentication token
    const token = localStorage.getItem("cm_token");

    // Attach token to request headers
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  }
);

// Export API instance
export default api;
