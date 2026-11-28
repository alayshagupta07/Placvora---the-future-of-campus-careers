
import { useState } from "react";
import {
  ShieldCheck,
  Mail,
  Lock,
  ArrowLeft,
} from "lucide-react";

const API_URL = "http://localhost:5000/api/tpo-auth";

export default function TPOAuth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      localStorage.setItem("placvoraTpoToken", data.token);
      localStorage.setItem("placvoraTpo", JSON.stringify(data.tpo));

      window.location.href = "/tpo";
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080817] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">

        <button
          onClick={() => {
            window.location.href = "/";
          }}
          className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Home
        </button>

        <div className="rounded-3xl border border-purple-500/20 bg-[#111126] p-8 shadow-2xl shadow-purple-950/30">

          <div className="mb-7 flex justify-center">
            <div className="rounded-2xl bg-purple-600/20 p-4 text-purple-400">
              <ShieldCheck size={38} />
            </div>
          </div>

          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-white">
              TPO Login
            </h1>
            <p className="mt-2 text-sm text-gray-400">
              Sign in to access the Placvora administration dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#09091a] px-4">
                <Mail size={18} className="text-purple-400" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter TPO email"
                  required
                  className="w-full bg-transparent py-3.5 text-white outline-none placeholder:text-gray-600"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#09091a] px-4">
                <Lock size={18} className="text-purple-400" />

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                  className="w-full bg-transparent py-3.5 text-white outline-none placeholder:text-gray-600"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-purple-600 py-3.5 font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Login to Dashboard"}
            </button>

          </form>

          <p className="mt-7 text-center text-xs text-gray-500">
            Secure access for Training & Placement Officers
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-gray-600">
          © 2026 Placvora. All rights reserved.
        </p>

      </div>
    </div>
  );
}
