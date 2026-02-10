"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(null);
  const router = useRouter();

  const images = [
    { src: "/images/gallery1.jpg", category: "Posters" },
    { src: "/images/gallery2.jpg", category: "Stills" },
    { src: "/images/gallery3.jpg", category: "Posters" },
    { src: "/images/gallery4.jpg", category: "BTS" },
    { src: "/images/gallery5.jpg", category: "BTS" },
    { src: "/images/gallery6.jpg", category: "BTS" },
    { src: "/images/gallery7.jpg", category: "BTS" },
  ];

  const filteredImages =
    activeCategory === "All"
      ? images
      : images.filter((img) => img.category === activeCategory);

  const openViewer = (index) => {
    setCurrentIndex(index);
  };

  const closeViewer = () => {
    setCurrentIndex(null);
  };

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === filteredImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? filteredImages.length - 1 : prev - 1
    );
  };

  return (
    <section className="min-h-screen py-20 px-4 text-white bg-black">
      {/* Back button */}
      <div className="max-w-6xl mx-auto mb-6">
        <button
          onClick={() => router.push("/")}
          className="px-4 py-2 border border-gray-600 rounded-full text-sm hover:bg-red-600 hover:border-red-600 transition"
        >
          ← Back
        </button>
      </div>

      <h1 className="text-3xl md:text-5xl text-center mb-10 text-red-500 tracking-widest">
        GALLERY
      </h1>

      {/* Category filters */}
      <div className="flex justify-center gap-4 mb-14 flex-wrap">
        {["All", "Posters", "Stills", "BTS"].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full border text-sm tracking-wider transition ${
              activeCategory === cat
                ? "bg-red-600 border-red-600"
                : "border-gray-600 hover:border-red-600"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Poster grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-2 gap-8">
        {filteredImages.map((img, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-black rounded-xl p-5 flex items-center justify-center cursor-pointer"
            onClick={() => openViewer(index)}
          >
            <img
              src={img.src}
              alt="poster"
              className="max-h-[340px] w-auto object-contain"
            />
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      {currentIndex !== null && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center"
          style={{ zIndex: 9999 }}
        >
          {/* Close */}
          <button
            onClick={closeViewer}
            className="absolute top-6 right-6 text-white text-4xl"
          >
            ✕
          </button>

          {/* Prev */}
          <button
            onClick={prevImage}
            className="absolute left-6 text-white text-5xl"
          >
            ‹
          </button>

          {/* Image */}
          <img
            src={filteredImages[currentIndex].src}
            className="max-h-[85vh] max-w-[90vw] object-contain"
          />

          {/* Next */}
          <button
            onClick={nextImage}
            className="absolute right-6 text-white text-5xl"
          >
            ›
          </button>

          {/* Download */}
          <a
            href={filteredImages[currentIndex].src}
            download
            className="absolute bottom-8 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-full text-white font-semibold"
          >
            Download
          </a>
        </div>
      )}
    </section>
  );
}
