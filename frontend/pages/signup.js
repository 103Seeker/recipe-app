import { useState } from "react";
import { signup } from "../utils/authHelpers";
import { useRouter } from "next/router";
import Button from "../components/ui/Button";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { user, error } = await signup(email, password);
    setLoading(false);
    if (error) {
      setError(error);
    } else {
      router.push("/ingredients");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-brand-pale to-white">
      <main className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-4xl font-bold text-brand mb-6 text-center">Create Account</h1>

        <form onSubmit={handleSignup} className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-gray-700">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full rounded-xl border border-gray-200 p-3 bg-brand-pale focus:outline-none"
              placeholder="you@example.com"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700">Password</span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full rounded-xl border border-gray-200 p-3 bg-brand-pale focus:outline-none"
              placeholder="••••••••"
            />
          </label>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <Button
            type="submit"
            className="w-full bg-brand text-white hover:brightness-95"
            disabled={loading}
          >
            {loading ? "Signing up..." : "Sign Up"}
          </Button>
        </form>

        <p className="mt-5 text-center text-gray-600">
          Already have an account?{" "}
          <a href="/signin" className="text-brand font-semibold">Sign In</a>
        </p>
      </main>
    </div>
  );
}
