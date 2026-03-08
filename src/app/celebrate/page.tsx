"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import FloatingPetals from "@/components/FloatingPetals";
import Confetti from "@/components/Confetti";

const MESSAGES = [
  {
    icon: "🌸",
    title: "You Are Extraordinary",
    text: "In a world full of ordinary, you shine like the rarest diamond. Your presence is a gift that keeps giving, your laughter a melody that lingers long after you've left the room.",
  },
  {
    icon: "💖",
    title: "Your Strength is Beautiful",
    text: "Every scar you carry is a testament to your resilience. Every challenge you've overcome has carved you into the magnificent person standing here today. You are not just surviving — you are thriving.",
  },
  {
    icon: "✨",
    title: "You Deserve the World",
    text: "Not just on Women's Day, but every single day — you deserve love that is deep, dreams that come true, and a life as beautiful as your heart. Never settle for anything less.",
  },
  {
    icon: "🌺",
    title: "You Inspire Everyone Around You",
    text: "Without even knowing it, you light the way for others. Your kindness, your grace, your courage — they ripple outward and touch lives in ways you can't even imagine.",
  },
];

export default function CelebratePage() {
  const router = useRouter();
  const [visibleMessages, setVisibleMessages] = useState(0);
  const [showFinal, setShowFinal] = useState(false);
  const [confetti, setConfetti] = useState(false);

  useEffect(() => {
    // Trigger confetti on mount
    setConfetti(true);
    const stop = setTimeout(() => setConfetti(false), 5000);

    // Reveal messages one by one
    MESSAGES.forEach((_, i) => {
      setTimeout(() => {
        setVisibleMessages(i + 1);
      }, 800 + i * 1000);
    });

    // Show final card
    setTimeout(() => {
      setShowFinal(true);
      setConfetti(true);
      setTimeout(() => setConfetti(false), 5000);
    }, 800 + MESSAGES.length * 1000 + 600);

    return () => clearTimeout(stop);
  }, []);

  return (
    <main
      className="relative min-h-screen overflow-x-hidden"
      style={{
        background:
          "linear-gradient(160deg, #fff0f7 0%, #fce4ec 25%, #f3e5f5 50%, #fff8e1 75%, #fff0f7 100%)",
      }}
    >
      <FloatingPetals count={25} />
      <Confetti active={confetti} />

      {/* Background blobs */}
      <div
        className="fixed w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background: "radial-gradient(circle, #e91e8c, transparent)",
          top: "10%",
          left: "-10%",
        }}
      />
      <div
        className="fixed w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background: "radial-gradient(circle, #9c27b0, transparent)",
          bottom: "10%",
          right: "-10%",
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-12 pb-24">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Animated flowers */}
          <div className="flex justify-center gap-4 text-4xl mb-6">
            {["🌹", "🌸", "💐", "🌺", "🌷"].map((f, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -12, 0], rotate: [-8, 8, -8] }}
                transition={{
                  duration: 2 + i * 0.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.3,
                }}
              >
                {f}
              </motion.span>
            ))}
          </div>

          <motion.div
            className="inline-block px-8 py-3 rounded-full text-white text-sm font-bold tracking-widest uppercase mb-6"
            style={{ background: "linear-gradient(135deg, #e91e8c, #9c27b0)" }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          >
            Happy Women's Day 2026 🎉
          </motion.div>

          <motion.h1
            className="font-playfair text-5xl md:text-6xl font-bold mb-4 leading-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <span className="gradient-text">This is For You,</span>
            <br />
            <span className="gradient-text">Remarkable Woman</span>
          </motion.h1>

          <motion.p
            className="font-dancing text-2xl"
            style={{ color: "#9c27b0" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            You've answered beautifully — because you ARE beautiful. 💕
          </motion.p>
        </motion.div>

        {/* Messages */}
        <div className="space-y-5">
          {MESSAGES.map((msg, i) => (
            <AnimatePresence key={i}>
              {visibleMessages > i && (
                <motion.div
                  className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 card-glow"
                  initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
                >
                  <div className="flex items-start gap-4">
                    <motion.span
                      className="text-4xl flex-shrink-0"
                      animate={{ rotate: [-5, 5, -5], scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {msg.icon}
                    </motion.span>
                    <div>
                      <h3 className="font-playfair text-xl font-bold text-gray-800 mb-2">
                        {msg.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          ))}
        </div>

        {/* Final big card */}
        <AnimatePresence>
          {showFinal && (
            <motion.div
              className="mt-10 rounded-3xl overflow-hidden"
              initial={{ opacity: 0, y: 60, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            >
              {/* Gradient header */}
              <div
                className="p-8 text-center text-white"
                style={{
                  background:
                    "linear-gradient(135deg, #e91e8c 0%, #9c27b0 50%, #f9a825 100%)",
                }}
              >
                <motion.div
                  className="text-6xl mb-4"
                  animate={{ scale: [1, 1.2, 1], rotate: [-5, 5, -5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  🎁
                </motion.div>
                <h2 className="font-playfair text-3xl font-bold mb-2">
                  Your Special Message
                </h2>
                <p className="opacity-90 text-lg">
                  Written from the heart, just for you
                </p>
              </div>

              {/* Message body */}
              <div className="bg-white p-8">
                <motion.blockquote
                  className="font-playfair text-xl md:text-2xl text-gray-700 italic text-center leading-relaxed mb-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  "You are the poem the universe wrote when it was feeling its
                  most inspired. You are the sunrise after the darkest night,
                  the warmth in winter, the courage in every heart that has
                  ever dared to love. On this Women's Day and every day,
                  may you know how deeply, truly, and completely you are
                  cherished."
                </motion.blockquote>

                <motion.div
                  className="flex justify-center gap-2 text-3xl mb-8"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.6, type: "spring" }}
                >
                  {["🌸", "💖", "✨", "💖", "🌸"].map((e, i) => (
                    <motion.span
                      key={i}
                      animate={{ y: [0, -8, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    >
                      {e}
                    </motion.span>
                  ))}
                </motion.div>

                <motion.p
                  className="font-dancing text-2xl text-center mb-8"
                  style={{ color: "#e91e8c" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  — With all the love in the world, Happy Women's Day! 🌹
                </motion.p>

                {/* Buttons */}
                <motion.div
                  className="flex flex-col sm:flex-row gap-4 justify-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                >
                  <button
                    className="btn-primary justify-center"
                    onClick={() => {
                      setConfetti(true);
                      setTimeout(() => setConfetti(false), 4000);
                    }}
                  >
                    Celebrate Again 🎉
                  </button>
                  <button
                    className="btn-primary justify-center"
                    style={{
                      background: "linear-gradient(135deg, #9c27b0, #673ab7)",
                    }}
                    onClick={() => router.push("/")}
                  >
                    Start Over ↺
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        {showFinal && (
          <motion.div
            className="text-center mt-10 text-gray-400 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <p>Made with 💕 to celebrate the most amazing woman</p>
            <p className="mt-1">March 8, 2026 · International Women's Day 🌍</p>
          </motion.div>
        )}
      </div>
    </main>
  );
}
