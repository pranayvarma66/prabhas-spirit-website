"use client";

import { useEffect, useState } from "react";

export default function Countdown() {

  const releaseDate = new Date("March 5, 2027 00:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {

      const now = new Date().getTime();
      const distance = releaseDate - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / (1000 * 60)) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });

    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-black py-20 text-white text-center px-4">

      <h2 className="text-2xl md:text-4xl mb-10 text-red-500">
        Spirit Release Countdown
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-xl mx-auto">

        {["days","hours","minutes","seconds"].map((unit) => (
          <div key={unit} className="bg-gray-900 p-6 rounded-xl">
            <p className="text-3xl md:text-5xl font-bold">
              {timeLeft[unit]}
            </p>
            <p className="capitalize mt-2">{unit}</p>
          </div>
        ))}

      </div>

    </section>
  );
}
