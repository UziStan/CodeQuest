"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";
import { useGamification } from "@/providers/gamification-provider";

export function ConfettiBurst() {
  const { showConfetti } = useGamification();

  useEffect(() => {
    if (showConfetti) {
      const duration = 2000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.7 },
          colors: ["#16A34A", "#F59E0B", "#4ECDC4", "#A855F7", "#FF6B6B"],
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.7 },
          colors: ["#16A34A", "#F59E0B", "#4ECDC4", "#A855F7", "#FF6B6B"],
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };

      frame();
    }
  }, [showConfetti]);

  return null;
}
