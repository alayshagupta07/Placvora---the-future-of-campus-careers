
import { useState } from "react";

export default function RecruiterAuth() {
  const [mode, setMode] = useState("register");
  const [form, setForm] = useState({
    recruiterName: "",
    companyName: "",
    email: "",
    password: "",
    companyWebsite: "",
    industry: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const isRegister = mode === "register";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const endpoint = isRegister ? "register" : "login";

      const response = await fetch(
        `http://localhost:5000/api/recruiter/${endpoint}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            isRegister
              ? form
              : { email: form.email, password: form.password }
          ),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      localStorage.setItem("placvoraRecruiterToken", data.token);
      localStorage.setItem(
        "placvoraRecruiter",
        JSON.stringify(data.recruiter)
      );

      setSuccess(data.message || "Success!");

      window.location.href = "/recruiter";
    } catch (err) {
      setError(err.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 15px",
    marginTop: "8px",
    borderRadius: "10px",
    border: "1px solid #34304f",
    background: "#171429",
    color: "#ffffff",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
  };

  const labelStyle = {
    color: "#c9c5dd",
    fontSize: "13px",
    fontWeight: "600",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, #29204b, #100d1d 55%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "30px 18px",
        fontFamily: "Inter, Arial, sans-serif",
        color: "white",
      }}
    >
      <div style={{ width: "100%", maxWidth: "480px" }}>
        <a
          href="/"
          style={{
            color: "#b7a4ff",
            textDecoration: "none",
            fontWeight: "700",
            fontSize: "22px",
          }}
        >
          Placvora<span style={{ color: "#a78bfa" }}>.</span>
        </a>

        <div
          style={{
            marginTop: "25px",
            padding: "32px",
            borderRadius: "20px",
            background: "rgba(27, 23, 47, 0.95)",
            border: "1px solid #393252",
            boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
          }}
        >
          <div style={{ marginBottom: "25px" }}>
            <div style={{ color: "#a78bfa", fontSize: "13px", fontWeight: "700" }}>
              RECRUITER PORTAL
            </div>

            <h1 style={{ fontSize: "27px", margin: "10px 0" }}>
              {isRegister ? "Create your account" : "Welcome back"}
            </h1>

            <p style={{ color: "#aaa4c1", fontSize: "14px", lineHeight: 1.6 }}>
              {isRegister
                ? "Join Placvora and connect with talented students."
                : "Sign in to manage your recruitment activities."}
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px", marginBottom: "24px" }}>
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setError("");
              }}
              style={{
                flex: 1,
                padding: "12px",
                borderRadius: "9px",
                border: "none",
                cursor: "pointer",
                color: "white",
                background: isRegister ? "#7655dc" : "#29243e",
              }}
            >
              Register
            </button>

            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
              }}
              style={{
                flex: 1,
                padding: "12px",
                borderRadius: "9px",
                border: "none",
                cursor: "pointer",
                color: "white",
                background: !isRegister ? "#7655dc" : "#29243e",
              }}
            >
              Login
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {isRegister && (
              <>
                <div style={{ marginBottom: "17px" }}>
                  <label style={labelStyle}>Recruiter Name *</label>
                  <input
                    style={inputStyle}
                    name="recruiterName"
                    placeholder="Enter your name"
                    value={form.recruiterName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div style={{ marginBottom: "17px" }}>
                  <label style={labelStyle}>Company Name *</label>
                  <input
                    style={inputStyle}
                    name="companyName"
                    placeholder="Enter company name"
                    value={form.companyName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div style={{ marginBottom: "17px" }}>
                  <label style={labelStyle}>Company Website</label>
                  <input
                    style={inputStyle}
                    name="companyWebsite"
                    placeholder="https://example.com"
                    value={form.companyWebsite}
                    onChange={handleChange}
                  />
                </div>

                <div style={{ marginBottom: "17px" }}>
                  <label style={labelStyle}>Industry</label>
                  <input
                    style={inputStyle}
                    name="industry"
                    placeholder="e.g. Technology"
                    value={form.industry}
                    onChange={handleChange}
                  />
                </div>
              </>
            )}

            <div style={{ marginBottom: "17px" }}>
              <label style={labelStyle}>Email Address *</label>
              <input
                style={inputStyle}
                type="email"
                name="email"
                placeholder="you@company.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div style={{ marginBottom: "22px" }}>
              <label style={labelStyle}>Password *</label>
              <input
                style={inputStyle}
                type="password"
                name="password"
                placeholder="Minimum 6 characters"
                value={form.password}
                onChange={handleChange}
                minLength={6}
                required
              />
            </div>

            {error && (
              <p style={{ color: "#ff8585", fontSize: "13px" }}>
                {error}
              </p>
            )}

            {success && (
              <p style={{ color: "#86efac", fontSize: "13px" }}>
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "15px",
                border: "none",
                borderRadius: "10px",
                background: "linear-gradient(90deg, #7655dc, #9b72f5)",
                color: "white",
                fontSize: "15px",
                fontWeight: "700",
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading
                ? "Please wait..."
                : isRegister
                ? "Create Recruiter Account"
                : "Login to Dashboard"}
            </button>
          </form>

          <p
            style={{
              textAlign: "center",
              color: "#aaa4c1",
              fontSize: "13px",
              marginTop: "23px",
            }}
          >
            {isRegister
              ? "Already have an account? "
              : "New to Placvora? "}
            <span
              onClick={() => {
                setMode(isRegister ? "login" : "register");
                setError("");
              }}
              style={{
                color: "#b69aff",
                cursor: "pointer",
                fontWeight: "700",
              }}
            >
              {isRegister ? "Login" : "Register"}
            </span>
          </p>
        </div>

        <p
          style={{
            textAlign: "center",
            color: "#77718f",
            fontSize: "12px",
            marginTop: "20px",
          }}
        >
          © 2026 Placvora. All rights reserved.
        </p>
      </div>
    </div>
  );
}
