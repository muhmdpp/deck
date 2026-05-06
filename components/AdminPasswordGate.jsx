"use client";

import { useState, useEffect } from "react";
import Logo from "./Logo";

export default function AdminPasswordGate({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const session = localStorage.getItem("wm_admin_session");
    if (session === "true") {
      setIsAuthenticated(true);
    }
    setIsChecking(false);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        localStorage.setItem("wm_admin_session", "true");
        setIsAuthenticated(true);
      } else {
        setError("Invalid password");
      }
    } catch (err) {
      setError("Error checking password");
    }
  };

  if (isChecking) return <div className="min-h-screen bg-wm-black"></div>;

  if (isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-wm-black px-4">
      <div className="max-w-md w-full p-8 bg-wm-surface border border-wm-muted/20">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <h1 className="font-display text-3xl mb-2 text-center">Admin Access</h1>
        <p className="text-wm-muted font-body mb-6 text-center">Enter your password to continue.</p>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full bg-wm-black border border-wm-muted/30 p-3 text-wm-light font-mono focus:border-wm-purple focus:outline-none transition-colors"
              required
            />
          </div>
          {error && <p className="text-red-400 text-sm font-mono">{error}</p>}
          <button
            type="submit"
            className="w-full bg-wm-purple hover:bg-wm-accent text-wm-white py-3 font-mono uppercase tracking-wider transition-colors border-2 border-transparent"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}
