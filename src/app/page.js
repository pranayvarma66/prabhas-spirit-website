"use client";

import { useState } from "react";
import IntroLoader from "../components/IntroLoader";
import Hero from "../components/Hero";
import Trailer from "../components/Trailer";
import Footer from "../components/Footer";
import SoundToggle from "../components/SoundToggle";
import CharacterGrid from "../components/CharacterGrid";
import Navbar from "../components/Navbar";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <IntroLoader onFinish={() => setLoading(false)} />}

      {!loading && (
        <>
        <Navbar />
          <Hero />
          <Trailer />
          <CharacterGrid />
          <Footer />
          <SoundToggle />
        </>
      )}
    </>
  );
}
