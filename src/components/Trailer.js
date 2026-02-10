"use client";

import { motion } from "framer-motion";
import YouTube from "react-youtube";

export default function Trailer() {
  return (
    <section id="trailer" className="bg-black py-32 px-4 text-white text-center">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-3xl md:text-5xl mb-12 text-red-500"
      >
        Official Sound Story
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="max-w-5xl mx-auto aspect-video"
      >
        <YouTube videoId="VCGVPiD4BP0" className="w-full h-full" />
      </motion.div>
    </section>
  );
}
