import { googleLogin } from "../api/auth";

export default function GoogleButton() {
  return (
    <button className="btn-google" onClick={googleLogin} type="button">
      <img src="https://developers.google.com/identity/images/g-logo.png" width={18} height={18} alt="" aria-hidden="true" />
      Continue with Google
    </button>
  );
}