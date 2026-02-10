"use client";

import { useRef, useState } from "react";

export default function SoundToggle() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleSound = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
    } else {
      audio.play().catch((err) => {
        console.log("Audio play failed:", err);
      });
    }

    setPlaying(!playing);
  };

  return (
    <>
      <audio ref={audioRef} loop preload="auto">
        <source src="/audio/Spirit.mp3" type="audio/mpeg" />
      </audio>

      <button
        onClick={toggleSound}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          background: "black",
          color: "white",
          border: "1px solid red",
          borderRadius:'50%',
          padding: "10px 14px",
          cursor: "pointer",
          zIndex: 1000,
        }}
      >
        {playing ? "Sound Off" : "Sound On"}
      </button>
    </>
  );
}
