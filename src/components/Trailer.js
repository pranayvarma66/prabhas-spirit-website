"use client";

import YouTube from "react-youtube";

export default function Trailer() {

  return (
    <section className="bg-black py-16 text-white px-4">

      <h2 className="text-2xl md:text-4xl text-center mb-10 text-red-500">
        Spirit Sound Story
      </h2>

      <div className="max-w-4xl mx-auto aspect-video">
        <YouTube
          videoId="VCGVPiD4BP0"
          className="w-full h-full"
        />
      </div>

    </section>
  );
}
