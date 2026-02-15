import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  GraduationCap,
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
  CheckCircle,
} from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("student");
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);
  const [emailValid, setEmailValid] = useState(false);

  const roles = [
    {
      value: "student",
      label: "Student",
      icon: "🎓",
      description: "Access your courses, assignments, and grades",
    },
    {
      value: "faculty",
      label: "Faculty",
      icon: "👨‍🏫",
      description: "Manage classes, attendance, and student records",
    },
    {
      value: "admin",
      label: "Admin",
      icon: "⚙️",
      description: "Full system access and administrative tools",
    },
  ];

  useEffect(() => {
    // Email validation
    if (formData.email && /\S+@\S+\.\S+/.test(formData.email)) {
      setEmailValid(true);
    } else {
      setEmailValid(false);
    }
  }, [formData.email]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsLoading(true);
      // Simulate API call
      setTimeout(() => {
        setIsLoading(false);
        navigate("/dashboard");
      }, 1500);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  return (
    <div className="login-page">
      <div className="animated-bg">
        <div className="floating-shapes">
          <div className="shape"></div>
          <div className="shape"></div>
          <div className="shape"></div>
          <div className="shape"></div>
        </div>
      </div>

      <div
        className="login-card animate-fade-in"
        style={{ maxWidth: "520px", padding: "48px 44px" }}
      >
        <div className="login-header">
          <div className="login-logo" style={{ width: "80px", height: "80px" }}>
            <GraduationCap size={40} />
          </div>
          <h1
            className="login-title"
            style={{ fontSize: "32px", marginBottom: "12px" }}
          >
            Welcome Back
          </h1>
          <p className="login-subtitle" style={{ fontSize: "15px" }}>
            Sign in to access your campus portal
          </p>
        </div>

        {/* Role Selection */}
        <div style={{ marginBottom: "32px" }}>
          <label
            className="form-label"
            style={{ marginBottom: "14px", display: "block" }}
          >
            I am a...
          </label>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "12px",
            }}
          >
            {roles.map((r) => (
              <button
                key={r.value}
                type="button"
                onClick={() => setRole(r.value)}
                style={{
                  padding: "16px 8px",
                  border:
                    role === r.value
                      ? "2px solid var(--primary)"
                      : "2px solid var(--glass-border)",
                  borderRadius: "var(--radius-md)",
                  background:
                    role === r.value
                      ? "rgba(99, 102, 241, 0.1)"
                      : "rgba(255, 255, 255, 0.05)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span style={{ fontSize: "28px" }}>{r.icon}</span>
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: role === r.value ? "var(--primary)" : "var(--dark)",
                  }}
                >
                  {r.label}
                </span>
              </button>
            ))}
          </div>
          <p
            style={{
              fontSize: "13px",
              color: "var(--gray)",
              marginTop: "12px",
              textAlign: "center",
              fontStyle: "italic",
            }}
          >
            {roles.find((r) => r.value === role)?.description}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ position: "relative" }}>
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="Enter your university email"
                value={formData.email}
                onChange={handleInputChange}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                style={{
                  paddingLeft: "48px",
                  borderColor: errors.email
                    ? "var(--danger)"
                    : focusedField === "email"
                      ? "var(--primary)"
                      : "var(--glass-border)",
                }}
              />
              <Mail
                size={20}
                style={{
                  position: "absolute",
                  left: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color:
                    focusedField === "email" ? "var(--primary)" : "var(--gray)",
                  transition: "color 0.3s ease",
                }}
              />
              {focusedField === "email" && emailValid && !errors.email && (
                <CheckCircle
                  size={18}
                  style={{
                    position: "absolute",
                    right: "14px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--success)",
                  }}
                />
              )}
            </div>
            {errors.email && (
              <p
                style={{
                  color: "var(--danger)",
                  fontSize: "12px",
                  marginTop: "6px",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                ⚠️ {errors.email}
              </p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="form-input"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleInputChange}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField(null)}
                style={{
                  paddingLeft: "48px",
                  borderColor: errors.password
                    ? "var(--danger)"
                    : focusedField === "password"
                      ? "var(--primary)"
                      : "var(--glass-border)",
                }}
              />
              <Lock
                size={20}
                style={{
                  position: "absolute",
                  left: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color:
                    focusedField === "password"
                      ? "var(--primary)"
                      : "var(--gray)",
                  transition: "color 0.3s ease",
                }}
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                style={{ right: "12px" }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && (
              <p
                style={{
                  color: "var(--danger)",
                  fontSize: "12px",
                  marginTop: "6px",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                ⚠️ {errors.password}
              </p>
            )}
          </div>

          <div className="form-actions">
            <label className="checkbox-wrapper">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleInputChange}
                style={{ width: "18px", height: "18px" }}
              />
              <span style={{ fontSize: "14px" }}>Remember me</span>
            </label>
            <a
              href="#"
              className="forgot-password"
              style={{ fontSize: "14px" }}
            >
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="btn btn-primary login-btn"
            disabled={isLoading}
            style={{
              opacity: isLoading ? 0.7 : 1,
              cursor: isLoading ? "not-allowed" : "pointer",
              position: "relative",
              padding: "16px",
              fontSize: "16px",
            }}
          >
            {isLoading ? (
              <>
                <span
                  style={{
                    width: "20px",
                    height: "20px",
                    border: "2px solid rgba(255,255,255,0.3)",
                    borderTopColor: "white",
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite",
                    display: "inline-block",
                    marginRight: "10px",
                  }}
                ></span>
                Signing in...
              </>
            ) : (
              <>
                Sign In
                <ArrowRight size={20} />
              </>
            )}
          </button>

          <style>{`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}</style>

          <div className="login-divider">
            <span>or continue with</span>
          </div>

          <div className="social-login">
            <button
              type="button"
              className="social-btn"
              style={{ flex: 1, padding: "14px" }}
            >
              <svg viewBox="0 0 24 24" width="22" height="22">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
            </button>
            <button
              type="button"
              className="social-btn"
              style={{ flex: 1, padding: "14px" }}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="currentColor"
              >
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
              </svg>
            </button>
            <button
              type="button"
              className="social-btn"
              style={{ flex: 1, padding: "14px" }}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="currentColor"
              >
                <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
              </svg>
            </button>
          </div>
        </form>

        <div className="login-footer">
          <p style={{ fontSize: "14px" }}>
            Don't have an account?{" "}
            <a href="#" style={{ fontWeight: "600" }}>
              Create new account
            </a>
          </p>
          <p
            style={{
              fontSize: "12px",
              color: "var(--gray)",
              marginTop: "10px",
            }}
          >
            By signing in, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>

        {/* Decorative elements */}
        <div
          style={{
            position: "absolute",
            bottom: "-24px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "10px",
          }}
        >
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "var(--primary)",
            }}
          ></div>
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "var(--secondary)",
            }}
          ></div>
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "var(--info)",
            }}
          ></div>
        </div>
      </div>

      {/* Feature highlights */}
      <div
        style={{
          position: "fixed",
          bottom: "28px",
          left: "28px",
          display: "flex",
          gap: "16px",
        }}
      >
        <div
          className="glass-card"
          style={{
            padding: "14px 18px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span style={{ fontSize: "22px" }}>🎯</span>
          <span style={{ fontSize: "14px", fontWeight: "500" }}>
            Smart Attendance
          </span>
        </div>
        <div
          className="glass-card"
          style={{
            padding: "14px 18px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span style={{ fontSize: "22px" }}>🤖</span>
          <span style={{ fontSize: "14px", fontWeight: "500" }}>
            AI Assistant
          </span>
        </div>
        <div
          className="glass-card"
          style={{
            padding: "14px 18px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span style={{ fontSize: "22px" }}>📊</span>
          <span style={{ fontSize: "14px", fontWeight: "500" }}>Analytics</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
