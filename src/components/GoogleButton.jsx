import { googleLogin } from "../api/auth";

export default function GoogleButton() {
  return (
    <button onClick={googleLogin} style={styles.btn}>
      <img src="https://developers.google.com/identity/images/g-logo.png" width={20} alt="G" />
      Continue with Google
    </button>
  );
}

const styles = {
  btn: {
    display: "flex", alignItems: "center", gap: "10px",
    padding: "10px 20px", border: "1px solid #ccc",
    borderRadius: "8px", background: "#fff",
    cursor: "pointer", fontSize: "15px", width: "100%",
    justifyContent: "center", marginTop: "10px",
  },
};