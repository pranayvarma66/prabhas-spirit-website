"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3 text-white">

        <h1 className="text-xl md:text-2xl font-bold text-red-500">
          SPIRIT
        </h1>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 text-lg">
          <li className="cursor-pointer hover:text-red-400">Home</li>
          <li className="cursor-pointer hover:text-red-400">Gallery</li>
          <li className="cursor-pointer hover:text-red-400">Trailer</li>
          <li className="cursor-pointer hover:text-red-400">Wallpapers</li>
        </ul>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <ul className="md:hidden text-white bg-black px-6 pb-6 space-y-4 text-lg">
          <li>Home</li>
          <li>Gallery</li>
          <li>Trailer</li>
          <li>Wallpapers</li>
        </ul>
      )}
    </nav>
  );
}
