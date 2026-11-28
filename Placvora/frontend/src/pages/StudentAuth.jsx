
import { useState } from "react";
import {
  GraduationCap,
  Mail,
  Lock,
  User,
  BookOpen,
  ArrowRight,
  Layers3,
  Eye,
  EyeOff,
  Sparkles,
} from "lucide-react";

const API_URL = "http://localhost:5000/api/auth";

export default function StudentAuth() {
  const [isLogin, setIsLogin] = useState(
    new URLSearchParams(window.location.search).get("mode") === "login"
  );

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    course: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!isLogin && form.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      const endpoint = isLogin ? "/login" : "/register";

      const payload = isLogin
        ? {
            email: form.email,
            password: form.password,
          }
        : {
            name: form.name,
            email: form.email,
            password: form.password,
            course: form.course,
          };

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      localStorage.setItem("placvoraToken", data.token);
      localStorage.setItem("placvoraStudent", JSON.stringify(data.student));

      setMessage(data.message || "Success!");

      window.location.href = "/student";
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px 15px 14px 44px",
    borderRadius: "12px",
    border: "1px solid rgba(167,139,250,0.22)",
    background: "rgba(15,12,30,0.8)",
    color: "#fff",
    fontSize: "14px",
    outline: "none",
  };

  const iconStyle = {
    position: "absolute",
    left: "15px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#a78bfa",
    width: "17px",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at 15% 15%, rgba(109,40,217,0.22), transparent 35%), radial-gradient(circle at 85% 85%, rgba(124,58,237,0.17), transparent 35%), #090713",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "30px 18px",
        fontFamily: "inherit",
      }}
    >
      <div style={{ width: "100%", maxWidth: "460px" }}>
        <a
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            color: "#fff",
            textDecoration: "none",
            fontSize: "23px",
            fontWeight: 800,
            marginBottom: "30px",
          }}
        >
          <span
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "12px",
              display: "grid",
              placeItems: "center",
              background: "linear-gradient(135deg,#8b5cf6,#6d28d9)",
            }}
          >
            <Layers3 size={21} />
          </span>
          plac<span style={{ color: "#a78bfa" }}>vora</span>
        </a>

        <div
          style={{
            padding: "34px",
            borderRadius: "24px",
            border: "1px solid rgba(167,139,250,0.2)",
            background: "rgba(24,19,42,0.92)",
            boxShadow: "0 25px 80px rgba(0,0,0,0.35)",
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              display: "grid",
              placeItems: "center",
              borderRadius: "16px",
              background: "rgba(139,92,246,0.17)",
              color: "#c4b5fd",
              marginBottom: "20px",
            }}
          >
            <GraduationCap size={27} />
          </div>

          <div
            style={{
              color: "#a78bfa",
              fontSize: "11px",
              fontWeight: 800,
              letterSpacing: "2px",
              marginBottom: "10px",
            }}
          >
            <Sparkles size={13} style={{ display: "inline", verticalAlign: "middle" }} /> STUDENT PORTAL
          </div>

          <h1 style={{ fontSize: "29px", margin: "0 0 9px", letterSpacing: "-1px" }}>
            {isLogin ? "Welcome back!" : "Create your account"}
          </h1>

          <p style={{ color: "#aaa2bd", fontSize: "14px", lineHeight: 1.6, margin: "0 0 25px" }}>
            {isLogin
              ? "Sign in to continue your career journey with Placvora."
              : "Join Placvora and take the next step towards your career."}
          </p>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <>
                <label style={labelStyle}>Full name</label>
                <div style={fieldStyle}>
                  <User style={iconStyle} />
                  <input
                    name="name"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                  />
                </div>

                <label style={labelStyle}>Course</label>
                <div style={fieldStyle}>
                  <BookOpen style={iconStyle} />
                  <input
                    name="course"
                    placeholder="e.g. B.Tech CSE"
                    value={form.course}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                </div>
              </>
            )}

            <label style={labelStyle}>Email address</label>
            <div style={fieldStyle}>
              <Mail style={iconStyle} />
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
                style={inputStyle}
              />
            </div>

            <label style={labelStyle}>Password</label>
            <div style={fieldStyle}>
              <Lock style={iconStyle} />
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
                style={{ ...inputStyle, paddingRight: "45px" }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "13px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  color: "#aaa2bd",
                  cursor: "pointer",
                }}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {error && (
              <p style={{ color: "#fca5a5", fontSize: "13px", margin: "14px 0" }}>
                {error}
              </p>
            )}

            {message && (
              <p style={{ color: "#86efac", fontSize: "13px", margin: "14px 0" }}>
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "15px",
                marginTop: "15px",
                border: "none",
                borderRadius: "12px",
                background: "linear-gradient(135deg,#8b5cf6,#6d28d9)",
                color: "#fff",
                fontSize: "15px",
                fontWeight: 750,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "9px",
              }}
            >
              {loading
                ? "Please wait..."
                : isLogin
                  ? "Sign in"
                  : "Create account"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div
            style={{
              textAlign: "center",
              marginTop: "24px",
              color: "#aaa2bd",
              fontSize: "14px",
            }}
          >
            {isLogin ? "New to Placvora? " : "Already have an account? "}
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
                setMessage("");
              }}
              style={{
                border: "none",
                background: "none",
                color: "#c4b5fd",
                fontWeight: 750,
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              {isLogin ? "Create account" : "Sign in"}
            </button>
          </div>
        </div>

        <p
          style={{
            textAlign: "center",
            color: "#716982",
            fontSize: "12px",
            marginTop: "22px",
          }}
        >
          © {new Date().getFullYear()} Placvora · Student Career Portal
        </p>
      </div>
    </div>
  );
}

const labelStyle = {
  display: "block",
  color: "#ddd6fe",
  fontSize: "13px",
  fontWeight: 650,
  marginBottom: "8px",
  marginTop: "17px",
};

const fieldStyle = {
  position: "relative",
  width: "100%",
};
