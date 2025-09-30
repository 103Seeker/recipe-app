import Button from "../components/ui/Button";
import { useRouter } from "next/router";

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-white to-brand-pale text-center p-6">
      <h1 className="text-5xl font-bold text-brand mb-4">Welcome to Swaadence</h1>
      <p className="text-lg text-gray-600 mb-8">
        Discover recipes based on what’s in your kitchen.
      </p>
      <Button
        onClick={() => router.push("/signin")}
        className="bg-brand text-white px-6 py-3 rounded-xl hover:brightness-95"
      >
        Get Started
      </Button>
    </div>
  );
}
