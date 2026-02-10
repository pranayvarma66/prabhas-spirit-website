"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top bar */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 1000,
          padding: "15px 20px",
          display: "flex",
          alignItems: "center",
          background: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(6px)",
        }}
      >
        {/* Hamburger icon */}
        <div
          onClick={() => setOpen(!open)}
          style={{
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            gap: "5px",
          }}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </div>
      </div>

      {/* Blur overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.3)",
            backdropFilter: "blur(8px)",
            zIndex: 998,
          }}
        />
      )}

      {/* Left-side image menu */}
      {open && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "260px",
            height: "100vh",
            backgroundImage: "url('/images/PoliceDress.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            padding: "80px 30px",
            zIndex: 999,
          }}
        >
          {/* Dark overlay for readability */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0,0,0,0.6)",
            }}
          />

          {/* Menu items */}
          <div style={{ position: "relative", zIndex: 2 }}>
            <Link href="/" onClick={() => setOpen(false)}>
              <p className="nav-item">Home</p>
            </Link>

            {/* <Link href="/gallery" onClick={() => setOpen(false)}>
              <p className="nav-item">Gallery</p>
            </Link> */}

            <Link href="/#trailer" onClick={() => setOpen(false)}>
              <p className="nav-item">Trailer</p>
            </Link>

            <Link href="/#cast" onClick={() => setOpen(false)}>
              <p className="nav-item">Cast</p>
            </Link>
          </div>
        </div>
      )}

      {/* Styles */}
      <style jsx>{`
        .bar {
          width: 26px;
          height: 3px;
          background: white;
        }

        .nav-item {
          color: white;
          font-size: 20px;
          margin: 20px 0;
          cursor: pointer;
          transition: 0.3s;
          text-align: left;
        }

        .nav-item:hover {
          color: red;
          transform: translateX(5px);
        }
      `}</style>
    </>
  );
}
