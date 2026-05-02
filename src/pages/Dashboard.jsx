import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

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

  return <p style={{ textAlign: "center", marginTop: "40vh" }}>Redirecting...</p>;
}