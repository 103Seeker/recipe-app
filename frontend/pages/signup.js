import { useState } from "react";
import { signup } from "../utils/authHelpers";
import { useRouter } from "next/router";
import { getAuth } from "firebase/auth";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPass) {
      setError("Passwords do not match!");
      return;
    }

    const { user, error } = await signup(email, password);
    if (error) {
      setError(error);
      return;
    }

    try {
      const token = await user.getIdToken();

      await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          uid: user.uid,
          email: user.email,
          name: name,
        }),
      });

      router.push("/ingredients");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden">
      {/* Blobs */}
      <img
        src="/assets/VectorBlob.svg"
        alt="blob"
        className="absolute top-0 right-0 w-52 transform translate-x-1/3 -translate-y-1/3 rotate-90"
      />
      <img
        src="/assets/VectorBlob.svg"
        alt="blob"
        className="absolute bottom-0 left-0 w-52 transform -translate-x-1/3 translate-y-1/3 -rotate-90"
      />

      {/* Form card */}
      <div className="bg-white text-center w-full max-w-md px-8 py-10 relative z-10">
        <h1 className="text-4xl font-bold text-[#FFBD4B] mb-8">Swaadence</h1>

        <form onSubmit={handleSignup} className="space-y-5">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name (optional)"
            className="w-full p-3 border rounded bg-[#FFF0E6] focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-3 border rounded bg-[#FFF0E6] focus:outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-3 border rounded bg-[#FFF0E6] focus:outline-none"
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
            required
            className="w-full p-3 border rounded bg-[#FFF0E6] focus:outline-none"
          />
          <button
            type="submit"
            className="w-full bg-[#FFBD4B] text-white py-3 rounded font-semibold"
          >
            Sign Up
          </button>
        </form>

        {error && <p className="text-red-500 mt-3">{error}</p>}

        <p className="mt-5 text-gray-700">
          Already have an account?{" "}
          <a href="/signin" className="text-[#FFBD4B] font-semibold">
            Sign In
          </a>
        </p>
      </div>
    </div>
  );
}
