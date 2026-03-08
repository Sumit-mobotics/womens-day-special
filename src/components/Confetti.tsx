"use client";

import { useEffect, useState } from "react";

interface Piece {
  id: number;
  emoji: string;
  left: number;
  duration: number;
  delay: number;
  size: number;
}

const CONFETTI = ["🎉", "🎊", "✨", "💕", "🌸", "🌟", "💐", "🎈", "💖", "🌺"];

export default function Confetti({ active }: { active: boolean }) {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    if (!active) return;
    const generated = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      emoji: CONFETTI[Math.floor(Math.random() * CONFETTI.length)],
      left: Math.random() * 100,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 3,
      size: 1 + Math.random() * 1.5,
    }));
    setPieces(generated);
  }, [active]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti select-none"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}rem`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          {p.emoji}
        </div>
      ))}
    </div>
  );
}
