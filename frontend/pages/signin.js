import { useState } from "react";
import { signin } from "../utils/authHelpers";
import { useRouter } from "next/router";

export default function SigninPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSignin = async (e) => {
    e.preventDefault();
    setError("");
    const { user, error } = await signin(email, password);
    if (error) {
      setError(error);
    } else {
      router.push("/ingredients");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden">
      {/* Blobs */}
      <img
        src="/assets/VectorBlob.svg"
        alt="blob"
        className="absolute top-0 left-0 w-52 transform -translate-x-1/3 -translate-y-1/3"
      />
      <img
        src="/assets/VectorBlob.svg"
        alt="blob"
        className="absolute bottom-0 right-0 w-52 transform translate-x-1/3 translate-y-1/3 rotate-180"
      />

      {/* Form card */}
      <div className="bg-white text-center w-full max-w-md px-8 py-10 relative z-10">
        <h1 className="text-4xl font-bold text-[#FFBD4B] mb-8">Swaadence</h1>

        <form onSubmit={handleSignin} className="space-y-5">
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
          <button
            type="submit"
            className="w-full bg-[#FFBD4B] text-white py-3 rounded font-semibold"
          >
            Sign In
          </button>
        </form>

        {error && <p className="text-red-500 mt-3">{error}</p>}

        <p className="mt-5 text-gray-700">
          Don’t have an account?{" "}
          <a href="/signup" className="text-[#FFBD4B] font-semibold">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}
