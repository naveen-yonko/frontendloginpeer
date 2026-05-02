import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";
import "../styles/auth.css";

export default function Dashboard() {
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      localStorage.setItem("token", token);
      // Clean the token from URL then redirect
      window.location.href = import.meta.env.VITE_REDIRECT_URL;
    } else {
      // Already logged in (no token in URL), redirect directly
      const existing = localStorage.getItem("token");
      if (existing) {
        window.location.href = import.meta.env.VITE_REDIRECT_URL;
      }
    }
  }, [searchParams]);

  return (
    <div className="auth-page">
      <ThemeToggle />
      <div style={{ textAlign: "center", color: "var(--text-muted)" }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginBottom: 12 }}>
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
        <p style={{ fontSize: 16 }}>Redirecting…</p>
      </div>
    </div>
  );
}