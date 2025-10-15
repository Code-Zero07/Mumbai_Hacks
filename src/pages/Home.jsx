import { motion } from "framer-motion";

// 🔹 Clean, smooth, gradient hero section
export default function Home() {
  return (
    <div
      className="relative w-full min-h-screen text-white overflow-hidden flex flex-col"
      style={{
        background: "linear-gradient(180deg, #000000 0%, #FFD700 100%)", // Black → Gold
      }}
    >
      {/* 🔹 Optional subtle overlay to soften gradient */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* 🔹 Hero Section */}
      <main className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between pt-24 pb-24 flex-grow px-6">
        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:w-1/2 text-left"
        >
          <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight mb-6 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
            Empower developers. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200">
              Engineer excellence.
            </span>
          </h1>

          <p className="text-gray-200 text-lg mb-10 max-w-lg leading-relaxed">
            We help technology companies provide exceptional developer
            experiences. We make developer tools, SDKs, and libraries for the
            open-source ecosystem.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="text-white font-semibold px-0 py-2 rounded-lg flex items-center hover:text-yellow-400 transition-all group"
          >
            Explore our services
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 ml-2 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </motion.button>
        </motion.div>

        {/* Right Section — optional: add logo/image later */}
        <div className="hidden lg:flex w-1/2 justify-center items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="text-6xl font-bold text-yellow-300 drop-shadow-[0_0_20px_rgba(255,215,0,0.5)]"
          >
            INNOVATE
          </motion.div>
        </div>
      </main>
    </div>
  );
}