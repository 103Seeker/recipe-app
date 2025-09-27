// pages/welcome.js
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/router";

export default function Welcome() {
  const [step, setStep] = useState(1);
  const router = useRouter();

  useEffect(() => {
    if (step === 1) {
      setTimeout(() => setStep(2), 2500); // after blob animation
    } else if (step === 2) {
      setTimeout(() => router.push("/signin"), 2000); // go to signin
    }
  }, [step, router]);

  return (
    <div className="h-screen w-screen overflow-hidden">
      <AnimatePresence>
        {step === 1 && (
          <motion.div
            key="screen1"
            className="flex items-center justify-center h-full bg-white relative"
          >
            <motion.div
              initial={{ scale: 1, opacity: 1 }}
              animate={{ scale: 12, opacity: 0 }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
              className="flex items-center justify-center"
            >
              <div className="relative">
                <img src="/assets/Vectorblob.svg" alt="blob" className="w-40" />
                <h1 className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-white">
                  Swaadence
                </h1>
              </div>
            </motion.div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="screen2"
            className="flex flex-col items-center justify-center h-full bg-[#f9cb70]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <h1 className="text-5xl font-extrabold text-white mb-3">Swaadence</h1>
            <p className="text-lg font-semibold text-white tracking-wide">
              WELCOME
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
