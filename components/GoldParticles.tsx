"use client";

import { motion } from "framer-motion";

const particles = [
  { id: 1, left: "6%", size: 5, duration: 14, delay: 0, drift: 22, isStar: false },
  { id: 2, left: "14%", size: 8, duration: 18, delay: 2.5, drift: -28, isStar: true },
  { id: 3, left: "23%", size: 4, duration: 13, delay: 1.2, drift: 18, isStar: false },
  { id: 4, left: "32%", size: 7, duration: 19, delay: 4.0, drift: -20, isStar: true },
  { id: 5, left: "41%", size: 5, duration: 15, delay: 0.8, drift: 25, isStar: false },
  { id: 6, left: "50%", size: 9, duration: 20, delay: 3.2, drift: -24, isStar: true },
  { id: 7, left: "59%", size: 4, duration: 14, delay: 1.8, drift: 20, isStar: false },
  { id: 8, left: "68%", size: 7, duration: 17, delay: 5.0, drift: -18, isStar: true },
  { id: 9, left: "77%", size: 5, duration: 15, delay: 2.0, drift: 26, isStar: false },
  { id: 10, left: "86%", size: 8, duration: 19, delay: 3.8, drift: -22, isStar: true },
  { id: 11, left: "93%", size: 4, duration: 13, delay: 0.5, drift: 16, isStar: false },
  { id: 12, left: "19%", size: 6, duration: 16, delay: 6.2, drift: -15, isStar: false },
  { id: 13, left: "46%", size: 5, duration: 15, delay: 5.5, drift: 19, isStar: false },
  { id: 14, left: "73%", size: 6, duration: 17, delay: 4.5, drift: -21, isStar: false },
];

export default function GoldParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          style={{ left: p.left, top: "-5%" }}
          initial={{ y: "-5vh", x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: "108vh",
            x: [0, p.drift, -p.drift * 0.6, p.drift * 0.4, 0],
            opacity: [0, 0.75, 0.85, 0.6, 0],
            rotate: p.isStar ? [0, 180, 360] : [0, 90, 180],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute"
        >
          {p.isStar ? (
            <span
              style={{ fontSize: `${p.size + 4}px` }}
              className="block select-none text-[var(--theme-accent)] drop-shadow-[0_0_6px_rgba(212,175,55,0.65)]"
            >
              ✦
            </span>
          ) : (
            <span
              style={{ width: `${p.size}px`, height: `${p.size}px` }}
              className="block rounded-full bg-gradient-to-br from-amber-200 via-[var(--theme-accent)] to-amber-600 shadow-[0_0_8px_rgba(212,175,55,0.7)]"
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}