import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signup } from "../api/auth";
import GoogleButton from "../components/GoogleButton";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await signup(form);
      localStorage.setItem("token", data.token);
      window.location.href = import.meta.env.VITE_REDIRECT_URL;
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Create Account</h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input style={styles.input} type="text" placeholder="Full Name"
            value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input style={styles.input} type="email" placeholder="Email"
            value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input style={styles.input} type="password" placeholder="Password (min 6 chars)"
            value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6} />
          <button style={styles.btn} type="submit">Sign Up</button>
        </form>
        <GoogleButton />
        <p style={{ marginTop: "15px" }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { display:"flex", justifyContent:"center", alignItems:"center", height:"100vh", background:"#f0f2f5" },
  card: { background:"#fff", padding:"40px", borderRadius:"12px", width:"360px", boxShadow:"0 4px 20px rgba(0,0,0,0.1)" },
  input: { width:"100%", padding:"10px", margin:"8px 0", borderRadius:"8px", border:"1px solid #ccc", fontSize:"15px", boxSizing:"border-box" },
  btn: { width:"100%", padding:"11px", background:"#4f46e5", color:"#fff", border:"none", borderRadius:"8px", fontSize:"16px", cursor:"pointer", marginTop:"8px" },
  error: { color:"red", fontSize:"14px" },
};