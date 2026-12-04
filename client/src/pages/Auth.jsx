
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Auth() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({});

  const { login, register } = useAuth();
  const nav = useNavigate();

  // Handle input changes
  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Handle login and registration
  const submit = async (e) => {
    e.preventDefault();

    try {
      if (mode === "login") {
        await login(form);
      } else {
        await register(form);
      }

      toast.success("Welcome to CampusMind!");
      nav("/dashboard");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong"
      );
    }
  };

  // Form fields based on selected mode
  const fields =
    mode === "register"
      ? [
          { name: "name", label: "Full name" },
          { name: "email", label: "Email", type: "email" },
          {
            name: "password",
            label: "Password",
            type: "password",
          },
          {
            name: "confirmPassword",
            label: "Confirm password",
            type: "password",
          },
          {
            name: "college",
            label: "College (optional)",
            required: false,
          },
        ]
      : [
          { name: "email", label: "Email", type: "email" },
          {
            name: "password",
            label: "Password",
            type: "password",
          },
        ];

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* Brand */}
        <div className="brand large">
          ✦ CampusMind <span>AI</span>
        </div>

        <p className="muted">
          Your personal academic companion.
        </p>

        {/* Login and Register Tabs */}
        <div className="tabs">
          <button
            className={mode === "login" ? "selected" : ""}
            onClick={() => setMode("login")}
          >
            Login
          </button>

          <button
            className={mode === "register" ? "selected" : ""}
            onClick={() => setMode("register")}
          >
            Create account
          </button>
        </div>

        {/* Authentication Form */}
        <form onSubmit={submit}>
          {fields.map((field) => (
            <label key={field.name}>
              {field.label}

              <input
                name={field.name}
                type={field.type || "text"}
                required={field.required !== false}
                onChange={change}
                placeholder={field.label}
              />
            </label>
          ))}

          {/* Submit Button */}
          <button className="btn wide">
            {mode === "login"
              ? "Sign in"
              : "Create account"}
          </button>
        </form>

      </div>
    </div>
  );
}
