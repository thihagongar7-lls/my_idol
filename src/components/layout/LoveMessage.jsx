import { motion } from "framer-motion"

export default function LoveMessage() {
  return (
    <>
      <div className="p-10 text-center bg-white">
        <motion.h2
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          className="text-3xl text-pink-500 mb-4"
        >
          💌  Message for you
        </motion.h2>

        <p className="text-gray-600 max-w-xl mx-auto">
          Even if you don’t know me, I’ll always support you 💖
          You make my days brighter 🌸
        </p>
      </div>

      <div className="h-screen flex flex-col items-center justify-center 
      bg-gradient-to-br from-rose-200 to-pink-300 text-center">

        <h2 className="text-4xl text-white">
          🌙 Good Night My Idol
        </h2>

        <p className="text-white mt-3">
          I'll always support you 💖
        </p>
      </div>
    </>
  )
}