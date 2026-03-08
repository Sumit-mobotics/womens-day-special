"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import FloatingPetals from "@/components/FloatingPetals";
import Confetti from "@/components/Confetti";
import { hearts } from "@/data/hearts";

// Fixed scattered positions for each heart on screen
const POSITIONS = [
  { x: "18%", y: "30%", size: 80, floatY: -18, dur: 2.8, delay: 0.0 },
  { x: "75%", y: "22%", size: 64, floatY: -14, dur: 3.3, delay: 0.5 },
  { x: "50%", y: "55%", size: 96, floatY: -24, dur: 2.5, delay: 0.3 },
  { x: "14%", y: "65%", size: 58, floatY: -12, dur: 3.6, delay: 0.8 },
  { x: "80%", y: "60%", size: 72, floatY: -16, dur: 3.0, delay: 0.6 },
];

// Slightly varying deep red shades — romantic, mono, elegant
const HEART_COLORS = ["#ff2d55", "#ff6b6b", "#ff4081", "#ff1744", "#ff6f91"];

function HeartSVG({ id, size, isDone }: { id: number; size: number; isDone: boolean }) {
  const color = HEART_COLORS[id - 1];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        opacity: isDone ? 0.4 : 1,
        filter: isDone
          ? "none"
          : `drop-shadow(0 4px ${size * 0.14}px ${color}99)`,
      }}
    >
      <path
        d="M50 85 C50 85 5 55 5 28 C5 14 16 5 28 5 C36 5 44 9 50 16 C56 9 64 5 72 5 C84 5 95 14 95 28 C95 55 50 85 50 85Z"
        fill={color}
      />
      {/* subtle top-left shine */}
      <ellipse cx="32" cy="23" rx="8" ry="5.5" fill="rgba(255,255,255,0.18)" />
    </svg>
  );
}

export default function Home() {
  const [openId,    setOpenId   ] = useState<number | null>(null);
  const [confetti,  setConfetti ] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});
  const [opened,    setOpened   ] = useState<Set<number>>(new Set());

  const active = hearts.find((h) => h.id === openId) ?? null;

  const handleOpen = (id: number) => {
    setOpenId(id);
    setOpened((prev) => new Set(prev).add(id));
    if (hearts.find((h) => h.id === id)?.isSpecial) {
      setConfetti(true);
      setTimeout(() => setConfetti(false), 5000);
    }
  };

  const handleClose = () => setOpenId(null);

  return (
    <main
      className="relative min-h-screen overflow-hidden"
      style={{
        background: "linear-gradient(145deg, #fff0f7 0%, #fce4ec 35%, #f3e5f5 65%, #fff8e1 100%)",
      }}
    >
      <FloatingPetals count={14} />
      <Confetti active={confetti} />

      {/* Bg blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-96 h-96 rounded-full blur-3xl opacity-25"
          style={{ background: "radial-gradient(circle,#e91e8c,transparent)", top: "-8%", left: "-8%" }} />
        <div className="absolute w-80 h-80 rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle,#9c27b0,transparent)", bottom: "-5%", right: "-5%" }} />
        <div className="absolute w-64 h-64 rounded-full blur-3xl opacity-15"
          style={{ background: "radial-gradient(circle,#f9a825,transparent)", top: "40%", right: "10%" }} />
      </div>

      {/* Header */}
      <div className="relative z-10 flex flex-col items-center pt-10 px-4">
        <motion.div
          className="text-center mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-bold tracking-widest uppercase text-pink-400 mb-1">
            March 8, 2026
          </p>
          <h1 className="font-playfair text-3xl md:text-4xl font-bold gradient-text">
            Tap a heart for a surprise 💌
          </h1>
          <motion.p
            className="text-gray-500 text-sm mt-2 italic"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            {opened.size === 0
              ? "Each heart holds something special for you..."
              : opened.size < hearts.length
              ? `${hearts.length - opened.size} more heart${hearts.length - opened.size > 1 ? "s" : ""} to discover ✨`
              : "You've opened every heart 💖"}
          </motion.p>
        </motion.div>
      </div>

      {/* Hearts scattered on screen */}
      <div className="relative z-10" style={{ height: "calc(100vh - 120px)" }}>
        {hearts.map((heart, i) => {
          const pos    = POSITIONS[i];
          const isDone = opened.has(heart.id);

          return (
            <motion.button
              key={heart.id}
              className="absolute select-none focus:outline-none"
              style={{
                left: pos.x,
                top:  pos.y,
                width: pos.size,
                height: pos.size,
                transform: "translate(-50%, -50%)",
                opacity: isDone ? 0.35 : 1,
                cursor: isDone ? "default" : "pointer",
              }}
              animate={
                isDone
                  ? { scale: 0.7 }
                  : { y: [0, pos.floatY, 0], scale: [1, 1.07, 1] }
              }
              transition={
                isDone
                  ? { duration: 0.3 }
                  : { duration: pos.dur, repeat: Infinity, ease: "easeInOut", delay: pos.delay }
              }
              whileHover={!isDone ? { scale: 1.2 } : {}}
              whileTap={!isDone ? { scale: 0.88 } : {}}
              onClick={() => !isDone && handleOpen(heart.id)}
            >
              <HeartSVG id={heart.id} size={pos.size} isDone={isDone} />

              {/* Pulse ring */}
              {!isDone && (
                <motion.span
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${HEART_COLORS[heart.id - 1]}22, transparent 70%)`,
                  }}
                  animate={{ scale: [1, 1.7, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: pos.delay + 0.4 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* ── MODAL OVERLAY ── */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleClose}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0"
              style={{ background: "rgba(10,0,20,0.65)", backdropFilter: "blur(6px)" }}
            />

            <motion.div
              className="relative z-10 w-full max-w-sm mx-auto"
              initial={{ opacity: 0, scale: 0.7, y: 60 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 40 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              {active.isSpecial ? (
                /* ── SPECIAL MESSAGE CARD ── */
                <div
                  className="rounded-3xl overflow-hidden"
                  style={{ boxShadow: "0 30px 80px rgba(233,30,140,0.4), 0 10px 30px rgba(0,0,0,0.3)" }}
                >
                  <div
                    className="p-6 text-center text-white"
                    style={{ background: "linear-gradient(135deg,#e91e8c 0%,#9c27b0 50%,#f9a825 100%)" }}
                  >
                    <motion.div
                      className="text-5xl mb-2"
                      animate={{ scale: [1, 1.2, 1], rotate: [-5, 5, -5] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                    >
                      🌹
                    </motion.div>
                    <h2 className="font-playfair text-2xl font-bold">Happy Women's Day</h2>
                    <p className="opacity-80 text-sm mt-1">A message from the heart 💌</p>
                  </div>

                  <div className="bg-white px-7 py-6">
                    {active.message!.split("\n\n").map((para, pi) => (
                      <motion.p
                        key={pi}
                        className={`leading-relaxed text-gray-700 text-center ${pi === 0 ? "font-playfair text-lg italic" : "text-sm"} ${pi > 0 ? "mt-4" : ""}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + pi * 0.25 }}
                      >
                        {para}
                      </motion.p>
                    ))}

                    <motion.div
                      className="flex justify-center gap-2 text-2xl mt-5"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1, type: "spring" }}
                    >
                      {["🌸", "💖", "✨", "💖", "🌸"].map((e, i) => (
                        <motion.span key={i}
                          animate={{ y: [0, -7, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                        >{e}</motion.span>
                      ))}
                    </motion.div>

                    <motion.p
                      className="font-dancing text-xl text-center mt-4"
                      style={{ color: "#e91e8c" }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.2 }}
                    >
                      — With all my love, always 🌹
                    </motion.p>
                  </div>
                </div>
              ) : (
                /* ── POLAROID PHOTO CARD ── */
                <motion.div
                  initial={{ rotate: -6 }}
                  animate={{ rotate: -2 }}
                  transition={{ type: "spring", stiffness: 150 }}
                  style={{
                    background: "#fffdf8",
                    padding: "14px 14px 58px 14px",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.35), 0 4px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.9)",
                    borderRadius: "3px",
                    position: "relative",
                  }}
                >
                  {/* Tape strips */}
                  {[{ left: 24, rotate: -15 }, { right: 24, rotate: 15 }].map((t, ti) => (
                    <div key={ti} style={{
                      position: "absolute", top: -10,
                      left: "left" in t ? t.left : undefined,
                      right: "right" in t ? t.right : undefined,
                      width: 48, height: 18,
                      background: "rgba(249,168,37,0.38)",
                      borderRadius: 3,
                      transform: `rotate(${t.rotate}deg)`,
                    }} />
                  ))}

                  {/* Photo */}
                  <div key={active.id} className="relative overflow-hidden" style={{ aspectRatio: "4/3", background: "#f0e6d3" }}>
                    {imgErrors[active.id] ? (
                      <div
                        className="w-full h-full flex flex-col items-center justify-center gap-2"
                        style={{ background: `linear-gradient(135deg,${active.color}20,#9c27b040)` }}
                      >
                        <span className="text-5xl">📸</span>
                        <p className="text-gray-400 text-xs text-center px-4 leading-relaxed">
                          Add photo as<br />
                          <code className="bg-white/60 px-1 rounded">/public/photos/photo{active.id}.jpg</code>
                        </p>
                      </div>
                    ) : (
                      <motion.div
                        key={active.id}
                        className="w-full h-full"
                        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                        transition={{ duration: 0.65, ease: "easeOut", delay: 0.15 }}
                      >
                        <Image
                          src={active.photo!}
                          alt="A beautiful memory"
                          fill
                          className="object-cover"
                          onError={() => setImgErrors((p) => ({ ...p, [active.id]: true }))}
                          priority
                          style={{ filter: "contrast(1.04) saturate(1.06)" }}
                        />
                        {/* Film grain */}
                        <div className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-20"
                          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")" }} />
                      </motion.div>
                    )}
                  </div>

                  {/* Caption */}
                  <motion.p
                    className="absolute bottom-0 left-0 right-0 text-center font-dancing text-lg text-gray-500 pb-3"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
                    style={{ letterSpacing: "0.4px" }}
                  >
                    {active.caption}
                  </motion.p>
                </motion.div>
              )}

              {/* Message below photo */}
              {!active.isSpecial && (
                <motion.div
                  className="mt-4 bg-white/90 backdrop-blur-sm rounded-2xl px-5 py-4 text-center"
                  style={{ boxShadow: "0 8px 30px rgba(0,0,0,0.2)" }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <p className="font-playfair text-base text-gray-700 italic leading-relaxed">
                    "{active.message}"
                  </p>
                </motion.div>
              )}

              {/* Close hint */}
              <motion.p
                className="text-center text-white/60 text-xs mt-4"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
              >
                tap anywhere to close
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
