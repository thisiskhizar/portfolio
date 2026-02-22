"use client";

import { useEffect, useState } from "react";

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [phase, setPhase] = useState<"enter" | "exit">("enter");

  useEffect(() => {
    const exitTimer = setTimeout(() => setPhase("exit"), 250);
    const doneTimer = setTimeout(onComplete, 600);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        background: "hsl(var(--navy))",
        transform: phase === "exit" ? "translateY(-100%)" : "translateY(0)",
        transition: "transform 0.6s cubic-bezier(0.65, 0, 0.35, 1)",
      }}
    >
      <div
        className="flex flex-col items-center gap-6"
        style={{
          opacity: phase === "enter" ? 1 : 0,
          transform: phase === "enter" ? "scale(1)" : "scale(0.9)",
          transition: "opacity 0.3s ease, transform 0.3s ease",
        }}
      >
        <div className="loading-spinner" />
      </div>
    </div>
  );
};

export default LoadingScreen;
