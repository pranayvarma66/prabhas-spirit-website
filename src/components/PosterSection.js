"use client";

import { motion } from "framer-motion";

export default function PosterSection() {
  return (
    <section className="relative h-screen overflow-hidden">

      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/FirstLook.jpg')" }}
        initial={{ scale: 1.2 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 1.5 }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Text */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <h2 className="text-white text-4xl md:text-6xl font-semibold tracking-widest">
          THE SPIRIT RISES
        </h2>
      </div>

    </section>
  );
}
