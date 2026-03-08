"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter, useParams } from "next/navigation";
import Image from "next/image";
import FloatingPetals from "@/components/FloatingPetals";
import ProgressBar from "@/components/ProgressBar";
import Confetti from "@/components/Confetti";
import { questions } from "@/data/questions";

// 5 hearts with different positions, sizes and float offsets
const HEARTS = [
  { emoji: "💖", x: "20%",  y: "38%", size: 64, floatY: -18, floatDur: 2.8, delay: 0    },
  { emoji: "💗", x: "72%",  y: "28%", size: 52, floatY: -14, floatDur: 3.2, delay: 0.4  },
  { emoji: "💕", x: "50%",  y: "52%", size: 76, floatY: -22, floatDur: 2.5, delay: 0.7  },
  { emoji: "💓", x: "12%",  y: "62%", size: 48, floatY: -12, floatDur: 3.6, delay: 0.2  },
  { emoji: "💞", x: "82%",  y: "58%", size: 58, floatY: -16, floatDur: 3.0, delay: 0.9  },
];

export default function QuestionPage() {
  const router   = useRouter();
  const params   = useParams();
  const id       = Number(params.id);

  const question = questions.find((q) => q.id === id);

  const [phase,       setPhase      ] = useState<"hearts" | "reveal">("hearts");
  const [clickedHeart, setClickedHeart] = useState<number | null>(null);
  const [scattering,  setScattering ] = useState(false);
  const [imgError,    setImgError   ] = useState(false);
  const [confetti,    setConfetti   ] = useState(false);
  const [navigating,  setNavigating ] = useState(false);

  useEffect(() => {
    setPhase("hearts");
    setClickedHeart(null);
    setScattering(false);
    setImgError(false);
    setConfetti(false);
    setNavigating(false);
  }, [id]);

  if (!question) { router.replace("/"); return null; }

  const handleHeartClick = (i: number) => {
    if (scattering || phase === "reveal") return;
    setClickedHeart(i);
    setScattering(true);
    setTimeout(() => {
      setPhase("reveal");
      setConfetti(true);
      setTimeout(() => setConfetti(false), 4500);
    }, 600);
  };

  const handleNext = () => {
    if (navigating) return;
    setNavigating(true);
    router.push(id < questions.length ? `/question/${id + 1}` : "/celebrate");
  };

  const isLast = id === questions.length;

  // Each heart scatters to a random offscreen direction
  const scatterTargets = [
    { x: -400, y: -300, rotate: -120 },
    { x:  400, y: -200, rotate:  150 },
    { x: -200, y:  400, rotate: -200 },
    { x:  300, y:  350, rotate:  180 },
    { x:  500, y: -100, rotate: -90  },
  ];

  return (
    <main
      className="relative min-h-screen overflow-hidden"
      style={{
        background: `linear-gradient(145deg, #fff0f7 0%, #fce4ec 35%, #f3e5f5 65%, #fff8e1 100%)`,
      }}
    >
      <FloatingPetals count={10} />
      <Confetti active={confetti} />

      {/* Soft bg blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute w-125 h-125 rounded-full blur-3xl opacity-20"
          style={{ background: `radial-gradient(circle, ${question.color}, transparent)`, top: "-15%", right: "-10%" }}
        />
        <div
          className="absolute w-100 h-100 rounded-full blur-3xl opacity-15"
          style={{ background: "radial-gradient(circle, #f9a825, transparent)", bottom: "-10%", left: "-10%" }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center min-h-screen px-4 py-8">

        {/* Progress */}
        <motion.div
          className="w-full max-w-lg mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ProgressBar current={id} total={questions.length} />
        </motion.div>

        {/* Question text */}
        <motion.div
          className="w-full max-w-lg mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="bg-white/70 backdrop-blur-md rounded-3xl px-8 py-6 text-center card-glow">
            <motion.div
              className="text-5xl mb-3"
              animate={{ y: [0, -10, 0], rotate: [-5, 5, -5] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              {question.emoji}
            </motion.div>
            <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: question.color }}>
              Moment {id} of {questions.length}
            </p>
            <h2 className="font-playfair text-2xl md:text-3xl font-bold text-gray-800 leading-snug">
              {question.question}
            </h2>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">

          {/* ── HEARTS PHASE ── */}
          {phase === "hearts" && (
            <motion.div
              key="hearts"
              className="relative w-full max-w-lg"
              style={{ height: 280 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Hint */}
              <motion.p
                className="absolute top-0 left-0 right-0 text-center text-gray-500 text-sm italic"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                Tap a heart to reveal your message 💌
              </motion.p>

              {HEARTS.map((h, i) => (
                <motion.button
                  key={i}
                  className="absolute select-none focus:outline-none"
                  style={{
                    left: h.x,
                    top: h.y,
                    fontSize: h.size,
                    lineHeight: 1,
                    transform: "translate(-50%, -50%)",
                    filter: "drop-shadow(0 4px 12px rgba(233,30,140,0.35))",
                  }}
                  // Float animation
                  animate={
                    scattering
                      ? {
                          x: scatterTargets[i].x,
                          y: scatterTargets[i].y,
                          rotate: scatterTargets[i].rotate,
                          scale: clickedHeart === i ? 1.6 : 0.4,
                          opacity: clickedHeart === i ? [1, 1, 0] : 0,
                        }
                      : {
                          y: [0, h.floatY, 0],
                          scale: [1, 1.08, 1],
                        }
                  }
                  transition={
                    scattering
                      ? { duration: 0.55, ease: "easeIn" }
                      : {
                          duration: h.floatDur,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: h.delay,
                        }
                  }
                  whileHover={!scattering ? { scale: 1.25, filter: "drop-shadow(0 6px 20px rgba(233,30,140,0.6))" } : {}}
                  whileTap={!scattering ? { scale: 0.9 } : {}}
                  onClick={() => handleHeartClick(i)}
                >
                  {h.emoji}
                </motion.button>
              ))}
            </motion.div>
          )}

          {/* ── REVEAL PHASE ── */}
          {phase === "reveal" && (
            <motion.div
              key="reveal"
              className="w-full max-w-lg flex flex-col items-center gap-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              {/* Polaroid photo */}
              <motion.div
                initial={{ opacity: 0, y: -60, rotate: -8, scale: 0.7 }}
                animate={{ opacity: 1, y: 0, rotate: -2, scale: 1 }}
                transition={{ duration: 0.7, type: "spring", stiffness: 130, damping: 14 }}
                style={{
                  background: "#fffdf8",
                  padding: "14px 14px 52px 14px",
                  boxShadow:
                    "0 10px 40px rgba(0,0,0,0.22), 0 2px 8px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.8)",
                  borderRadius: "3px",
                  width: "100%",
                  maxWidth: 340,
                  position: "relative",
                }}
                className="mx-auto"
              >
                {/* Photo area */}
                <div
                  className="relative overflow-hidden"
                  style={{ width: "100%", aspectRatio: "4/3", background: "#f0e6d3" }}
                >
                  {imgError ? (
                    <div
                      className="w-full h-full flex flex-col items-center justify-center gap-2"
                      style={{ background: `linear-gradient(135deg, ${question.color}25, #9c27b040)` }}
                    >
                      <span className="text-5xl">📸</span>
                      <p className="text-gray-500 text-xs text-center px-4 leading-relaxed">
                        Add your photo as<br />
                        <code className="bg-white/60 px-1 rounded font-mono">
                          /public/photos/photo{id}.jpg
                        </code>
                      </p>
                    </div>
                  ) : (
                    <motion.div
                      className="w-full h-full"
                      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                      transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
                    >
                      <Image
                        src={question.photo}
                        alt="Your beautiful photo"
                        fill
                        className="object-cover"
                        onError={() => setImgError(true)}
                        priority
                        style={{ filter: "contrast(1.04) saturate(1.05)" }}
                      />
                    </motion.div>
                  )}

                  {/* Film grain overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-20"
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E\")",
                    }}
                  />
                </div>

                {/* Polaroid caption */}
                <motion.p
                  className="absolute bottom-0 left-0 right-0 text-center font-dancing text-lg text-gray-500 pb-3"
                  style={{ letterSpacing: "0.5px" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  {new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })} 🌸
                </motion.p>

                {/* Corner tape strips */}
                {[
                  { top: -8, left: 20, rotate: -15 },
                  { top: -8, right: 20, rotate: 15 },
                ].map((tape, ti) => (
                  <div
                    key={ti}
                    className="absolute"
                    style={{
                      top: tape.top,
                      left: "left" in tape ? tape.left : undefined,
                      right: "right" in tape ? tape.right : undefined,
                      width: 44,
                      height: 16,
                      background: "rgba(249,168,37,0.35)",
                      borderRadius: 2,
                      transform: `rotate(${tape.rotate}deg)`,
                    }}
                  />
                ))}
              </motion.div>

              {/* Message card */}
              <motion.div
                className="w-full bg-white/80 backdrop-blur-sm rounded-3xl px-7 py-6 card-glow text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6, type: "spring", stiffness: 120 }}
              >
                {/* Animated hearts row */}
                <motion.div
                  className="flex justify-center gap-1 text-xl mb-4"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.7, type: "spring" }}
                >
                  {["💕", "💖", "💗", "💓", "💞"].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={{ scale: [1, 1.35, 1] }}
                      transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.18 }}
                    >
                      {h}
                    </motion.span>
                  ))}
                </motion.div>

                <motion.h3
                  className="font-playfair text-xl md:text-2xl font-bold text-gray-800 mb-3 leading-snug"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.75 }}
                >
                  {question.photoMessage}
                </motion.h3>

                <motion.p
                  className="text-gray-600 leading-relaxed text-base"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                >
                  {question.subMessage}
                </motion.p>
              </motion.div>

              {/* Next button */}
              <motion.button
                className="btn-primary w-full max-w-lg justify-center"
                onClick={handleNext}
                disabled={navigating}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {navigating
                  ? "✨ Loading..."
                  : isLast
                  ? "See Your Special Surprise 🎁"
                  : "Continue the Journey →"}
              </motion.button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </main>
  );
}
