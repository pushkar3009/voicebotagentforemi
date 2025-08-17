import { useRouter } from "next/router";
import { motion } from "framer-motion";

export default function Home() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
      <motion.h1
        className="text-4xl font-bold mb-6"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        AI VoiceBot for EMI Collections
      </motion.h1>
      <p className="mb-8 text-lg text-center max-w-xl">
        Automated voice reminders and secure payment facilitation for EMI
        collections. Scalable, personalized, and multilingual.
      </p>
      <motion.button
        whileHover={{ scale: 1.05 }}
        className="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold shadow-lg"
        onClick={() => router.push("/dashboard")}
      >
        Start Demo
      </motion.button>
    </div>
  );
}
