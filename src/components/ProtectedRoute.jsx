import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const [isChecking, setIsChecking] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      if (!token) {
        setIsAuthorized(false);
        setIsChecking(false);
        return;
      }

      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        const isExpired = payload.exp * 1000 < new Date().getTime();

        if (isExpired) {
          localStorage.removeItem("token");
          setIsAuthorized(false);
        } else {
          setIsAuthorized(true);
        }
      } catch {
        localStorage.removeItem("token");
        setIsAuthorized(false);
      }

      setIsChecking(false);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [token]);

  if (isChecking) {
    return null;
  }

  if (!isAuthorized) {
    return <Navigate to="/login" replace />;
  }

  return children;
}