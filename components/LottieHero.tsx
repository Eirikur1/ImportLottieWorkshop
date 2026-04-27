"use client";

import Lottie from "lottie-react";
import { useEffect, useState } from "react";

// STUDENT STEP 1:
// Replace this file with your own exported Lottie JSON:
//   assets/lottie/hero.json
// If you choose a different filename, update the import below to match it.
import animationData from "@/assets/lottie/SuperCoolMonkey.json";

export default function LottieHero() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      className="pointer-events-none select-none will-change-transform"
      style={{
        // STUDENT STEP 2:
        // Change these two values if your animation needs more or less space.
        width: "min(60vmin, 320px)",
        height: "min(60vmin, 320px)",
        opacity: ready ? 1 : 0,
        transform: ready ? "translateY(0)" : "translateY(24px)",
        transition:
          "opacity 1.4s ease, transform 2.2s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      aria-hidden="true"
    >
      <Lottie
        animationData={animationData}
        // STUDENT STEP 3:
        // Set loop={false} if your animation should play only once.
        loop={false}
        autoplay
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
