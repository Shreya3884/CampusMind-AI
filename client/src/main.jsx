i
// React Imports
import React from "react";
import { createRoot } from "react-dom/client";

// Routing
import { BrowserRouter } from "react-router-dom";

// Context
import { AuthProvider } from "./context/AuthContext";

// Components
import App from "./App";
import { Toaster } from "react-hot-toast";

// Styles
import "./styles.css";

// Render Application
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />

        {/* Toast Notifications */}
        <Toaster position="top-right" />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
