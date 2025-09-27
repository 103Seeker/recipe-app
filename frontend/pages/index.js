import { useEffect } from "react";
import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/welcome"); // redirect immediately
  }, [router]);

  return null; // nothing is shown
}
