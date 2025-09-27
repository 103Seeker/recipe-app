// frontend/pages/auth.js
import { useState } from "react";
import { authRequest } from "../utils/authHelpers";
import { useRouter } from "next/router";

export default function AuthPage() {
  const [isRegister, setIsRegister] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (isRegister && password !== confirm) {
      setMessage("Passwords do not match");
      return;
    }

    const endpoint = isRegister ? "/api/signup" : "/api/signin";
    const { ok, data } = await authRequest(endpoint, { email, password });

    if (!ok) {
      setMessage(data?.error || "Something went wrong");
      return;
    }

    if (isRegister) {
      setMessage("Account created! Please sign in.");
      setIsRegister(false);
      setPassword("");
      setConfirm("");
    } else {
      setMessage("Signed in!");
      router.push("/ingredients");
    }
  };

  return (
    <main className="container py-5 d-flex justify-content-center">
      <div className="card shadow p-4" style={{ maxWidth: 420, width: "100%" }}>
        <h2 className="text-center mb-4">{isRegister ? "Create account" : "Sign in"}</h2>

        <form onSubmit={handleSubmit} className="d-grid gap-3">
          <input type="email" className="form-control" placeholder="Email"
                 value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="password" className="form-control" placeholder="Password"
                 value={password} onChange={(e) => setPassword(e.target.value)} required />
          {isRegister && (
            <input type="password" className="form-control" placeholder="Confirm password"
                   value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
          )}
          {message && <div className="text-center small">{message}</div>}
          <button className="btn btn-primary" type="submit">
            {isRegister ? "Register" : "Sign In"}
          </button>
        </form>

        <p className="text-center mt-3 mb-0">
          {isRegister ? "Already have an account?" : "New here?"}{" "}
          <button className="btn btn-link p-0" onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? "Sign in" : "Create account"}
          </button>
        </p>
      </div>
    </main>
  );
}
