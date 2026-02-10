"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const releaseDate = new Date("March 5, 2027 00:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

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

  const countdownItems = [
    { label: "Days", value: timeLeft.days, glow: "glow-red" },
    { label: "Hours", value: timeLeft.hours, glow: "glow-blue" },
    { label: "Minutes", value: timeLeft.minutes, glow: "glow-red" },
    { label: "Seconds", value: timeLeft.seconds, glow: "glow-blue" },
  ];

  return (
    <section className="w-full h-screen bg-black flex items-center justify-center">
      <div className="text-center px-4">

        {/* Caption */}
        <div
          style={{
            color: "red",
            fontWeight: "bold",
            lineHeight: "1",
            marginBottom: "15px",
          }}
        >
          <p style={{ fontSize: "14px", margin: "0" }}>
            INDIA’S BIGGEST SUPERSTAR
          </p>
          <p style={{ fontSize: "46px", margin: "0" }}>
            PRABHAS
          </p>
        </div>

        {/* Spirit Logo */}
        <img
          src="/images/SpiritLogo.png"
          alt="Spirit Logo"
          style={{
            width: "180px",
            margin: "0 auto",
            display: "block",
          }}
        />

        {/* Tagline */}
        <p
          style={{
            color: "#b3b3b3",
            marginTop: "20px",
            fontSize: "16px",
            letterSpacing: "1px",
            fontStyle: "italic",
          }}
        >
          “One man. One rage. One Spirit.”
        </p>

        {/* Release Info */}
        <div
          style={{
            marginTop: "15px",
            color: "red",
            fontWeight: "bold",
            lineHeight: "1.2",
          }}
        >
          <p style={{ margin: 0, fontSize: "14px" }}>
            WORLDWIDE RELEASE
          </p>
          <p style={{ margin: 0, fontSize: "20px" }}>
            05 MARCH 2027
          </p>
        </div>

        {/* Countdown Boxes */}
        <div
          style={{
            marginTop: "40px",
            display: "flex",
            gap: "15px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {countdownItems.map((item) => (
            <div
              key={item.label}
              className={item.glow}
              style={{
                backgroundColor: "#111",
                padding: "15px 18px",
                borderRadius: "8px",
                minWidth: "70px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: "26px",
                  fontWeight: "bold",
                  color: "white",
                }}
              >
                {item.value}
              </div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#aaa",
                  marginTop: "4px",
                  letterSpacing: "1px",
                }}
              >
                {item.label.toUpperCase()}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
