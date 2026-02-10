"use client";

import { useEffect, useState } from "react";

export default function IntroLoader({ onFinish }) {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
            onFinish();
        }, 2500);

        return () => clearTimeout(timer);
    }, [onFinish]);

    if (!visible) return null;

    return (
        <div
            style={{
                position: "fixed",
                inset: 0,
                backgroundColor: "black",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 9999,
            }}
        >
            <img
                src="/images/SpiritLogo.png"
                alt="Spirit Logo"
                style={{
                    width: "500px",
                    height: "auto",
                    animation: "fadeLogo 2s ease-in-out",
                    filter: "drop-shadow(0 0 20px rgba(255,0,0,0.5))",
                }}
            />
        </div>
    );
}
