
// ==========================================
// 1. IMPORTS
// ==========================================

import {
  Navigate,
  NavLink,
  Route,
  Routes,
  useNavigate
} from "react-router-dom";

import { useState } from "react";

import {
  LayoutDashboard,
  BookOpen,
  CalendarCheck,
  ListTodo,
  Brain,
  FileText,
  LogOut,
  Menu,
  X,
  BarChart3
} from "lucide-react";

// Context
import { useAuth } from "./context/AuthContext";

// Pages
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import Attendance from "./pages/Attendance";
import Work from "./pages/Work";
import AI from "./pages/AI";
import Materials from "./pages/Materials";
import Analytics from "./pages/Analytics";


// ==========================================
// 2. PROTECTED ROUTE
// ==========================================

function Protected({ children }) {

  const { user, loading } = useAuth();

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="center">
        Loading CampusMind…
      </div>
    );
  }

  // Allow access only to authenticated users
  return user ? children : <Navigate to="/login" />;
}


// ==========================================
// 3. MAIN APPLICATION LAYOUT
// ==========================================

function Shell() {

  const { user, logout } = useAuth();

  const [open, setOpen] = useState(false);

  const nav = useNavigate();


  // Sidebar navigation links
  const links = [
    ["Dashboard", "/dashboard", LayoutDashboard],
    ["Subjects", "/subjects", BookOpen],
    ["Attendance", "/attendance", CalendarCheck],
    ["Assignments & Tasks", "/work", ListTodo],
    ["AI Study Planner", "/ai", Brain],
    ["Study Materials", "/materials", FileText],
    ["Analytics", "/analytics", BarChart3]
  ];


  return (
    <div className="app-shell">

      {/* ==================================
          SIDEBAR
      ================================== */}

      <aside className={open ? "sidebar show" : "sidebar"}>

        {/* Brand */}
        <div className="brand">
          ✦ CampusMind <span>AI</span>
        </div>

        <p className="side-label">
          WORKSPACE
        </p>


        {/* Navigation Links */}
        {links.map(([label, to, Icon]) => (

          <NavLink
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              isActive ? "nav active" : "nav"
            }
            to={to}
            key={to}
          >
            <Icon size={18} />
            {label}
          </NavLink>

        ))}


        {/* Sidebar Bottom - User Profile */}
        <div className="side-bottom">

          <div className="avatar">
            {user?.name?.[0]?.toUpperCase()}
          </div>

          <div className="user-info">
            <b>{user?.name}</b>
            <small>Student workspace</small>
          </div>


          {/* Logout Button */}
          <button
            className="icon-btn"
            title="Logout"
            onClick={() => {
              logout();
              nav("/login");
            }}
          >
            <LogOut size={18} />
          </button>

        </div>

      </aside>


      {/* ==================================
          MAIN CONTENT
      ================================== */}

      <main className="main">

        {/* Top Navigation Bar */}
        <header className="topbar">

          {/* Mobile Menu Button */}
          <button
            className="icon-btn mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>

          <span>
            Academic workspace
          </span>

          <div className="top-right">
            Your learning, organized ✨
          </div>

        </header>


        {/* Application Pages */}
        <div className="content">

          <Routes>

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/subjects"
              element={<Subjects />}
            />

            <Route
              path="/attendance"
              element={<Attendance />}
            />

            <Route
              path="/work"
              element={<Work />}
            />

            <Route
              path="/ai"
              element={<AI />}
            />

            <Route
              path="/materials"
              element={<Materials />}
            />

            <Route
              path="/analytics"
              element={<Analytics />}
            />

            {/* Default Dashboard Route */}
            <Route
              path="*"
              element={<Navigate to="/dashboard" />}
            />

          </Routes>

        </div>

      </main>

    </div>
  );
}


// ==========================================
// 4. ROOT APP COMPONENT
// ==========================================

export default function App() {

  const { user } = useAuth();

  return (

    <Routes>

      {/* Login Route */}
      <Route
        path="/login"
        element={
          user
            ? <Navigate to="/dashboard" />
            : <Auth />
        }
      />


      {/* Protected Application Routes */}
      <Route
        path="/*"
        element={
          <Protected>
            <Shell />
          </Protected>
        }
      />

    </Routes>

  );
}
