// frontend/pages/Home.js
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { getAuth, signOut } from "firebase/auth";
import { checkAuth } from "../utils/authHelpers";

export default function Home() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = checkAuth((currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        router.push("/signin"); // redirect if not logged in
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    const auth = getAuth();
    await signOut(auth);
    router.push("/signin");
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">Welcome, {user.email} 🎉</h1>

      <div className="space-x-4 mb-6">
        <Link href="/add-recipe">
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg shadow">
            Add Recipe
          </button>
        </Link>
        <Link href="/recipes">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow">
            View Recipes
          </button>
        </Link>
      </div>

      <button
        onClick={handleLogout}
        className="px-4 py-2 bg-red-600 text-white rounded-lg shadow"
      >
        Logout
      </button>
    </div>
  );
}
