"use client";

import { motion } from "framer-motion";

export default function Gallery() {

  // 👉 Replace with your own images later
  const images = [
    "/images/FirstLook.jpg",
    "/images/FirstLook.jpg",
    "/images/FirstLook.jpg",
  ];

  return (
    <section className="bg-black py-16 text-white px-4">

      <h2 className="text-2xl md:text-4xl text-center mb-10 text-red-500">
        Gallery
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {images.map((img, index) => (
          <motion.img
            key={index}
            src={img}
            whileHover={{ scale: 1.05 }}
            className="rounded-xl w-full h-64 object-cover"
          />
        ))}

      </div>

    </section>
  );
}
