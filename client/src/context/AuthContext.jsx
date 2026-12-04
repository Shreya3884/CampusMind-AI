
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "../services/api";

// Create Authentication Context
const AuthContext = createContext(null);

// Custom Hook to access authentication context
export const useAuth = () => useContext(AuthContext);

// Authentication Provider
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check existing authentication on application load
  useEffect(() => {
    const token = localStorage.getItem("cm_token");

    if (token) {
      api
        .get("/auth/me")
        .then((response) => {
          setUser(response.data.user);
        })
        .catch(() => {
          localStorage.removeItem("cm_token");
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  // Login User
  const login = async (data) => {
    const response = await api.post("/auth/login", data);

    localStorage.setItem("cm_token", response.data.token);

    setUser(response.data.user);
  };

  // Register New User
  const register = async (data) => {
    const response = await api.post("/auth/register", data);

    localStorage.setItem("cm_token", response.data.token);

    setUser(response.data.user);
  };

  // Logout User
  const logout = () => {
    localStorage.removeItem("cm_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
