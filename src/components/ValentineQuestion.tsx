"use client";

import type { CSSProperties } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const AVOID_DISTANCE = 55;
const MOVE_COOLDOWN_MS = 200;

const confettiPieces = [
  { x: "6%", color: "#ff7aa8", size: "8px", delay: "0s", duration: "1.6s" },
  { x: "14%", color: "#ffd1e6", size: "6px", delay: "0.2s", duration: "1.4s" },
  { x: "22%", color: "#ffc2da", size: "10px", delay: "0.1s", duration: "1.8s" },
  { x: "30%", color: "#ff9ac4", size: "7px", delay: "0.4s", duration: "1.5s" },
  { x: "38%", color: "#ffb6d6", size: "9px", delay: "0.3s", duration: "1.7s" },
  { x: "46%", color: "#ff8bb9", size: "6px", delay: "0.15s", duration: "1.4s" },
  { x: "54%", color: "#ffd8ea", size: "10px", delay: "0.25s", duration: "1.8s" },
  { x: "62%", color: "#ff90be", size: "7px", delay: "0.05s", duration: "1.5s" },
  { x: "70%", color: "#ffc2da", size: "8px", delay: "0.35s", duration: "1.6s" },
  { x: "78%", color: "#ff7aa8", size: "6px", delay: "0.2s", duration: "1.4s" },
  { x: "86%", color: "#ffd1e6", size: "9px", delay: "0.45s", duration: "1.7s" },
  { x: "94%", color: "#ff9ac4", size: "7px", delay: "0.3s", duration: "1.5s" },
];

type ValentineQuestionProps = {
  accepted: boolean;
  onAccept: () => void;
};

export default function ValentineQuestion({ accepted, onAccept }: ValentineQuestionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const noRef = useRef<HTMLButtonElement>(null);
  const lastMoveRef = useRef(0);
  const [bounds, setBounds] = useState({ width: 0, height: 0 });
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  const pieces = useMemo(
    () =>
      confettiPieces.map((piece, index) => ({
        ...piece,
        id: index,
      })),
    []
  );

  const updateBounds = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    setBounds({ width: rect.width, height: rect.height });
    setNoPos({ x: rect.width * 0.7, y: rect.height * 0.6 });
  }, []);

  useEffect(() => {
    updateBounds();
    window.addEventListener("resize", updateBounds);
    return () => window.removeEventListener("resize", updateBounds);
  }, [updateBounds]);

  const teleportNo = useCallback(
    (avoidX: number, avoidY: number) => {
      if (!bounds.width || !bounds.height) return;
      const buttonRect = noRef.current?.getBoundingClientRect();
      const buttonWidth = buttonRect?.width ?? 90;
      const buttonHeight = buttonRect?.height ?? 38;
      const padding = 16;
      const minX = padding + buttonWidth / 2;
      const maxX = bounds.width - padding - buttonWidth / 2;
      const minY = padding + buttonHeight / 2;
      const maxY = bounds.height - padding - buttonHeight / 2;

      for (let i = 0; i < 12; i += 1) {
        const nextX = Math.random() * (maxX - minX) + minX;
        const nextY = Math.random() * (maxY - minY) + minY;
        const distance = Math.hypot(nextX - avoidX, nextY - avoidY);
        if (distance > AVOID_DISTANCE) {
          setNoPos({ x: nextX, y: nextY });
          return;
        }
      }

      setNoPos({ x: minX, y: minY });
    },
    [bounds]
  );

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!bounds.width || !bounds.height || !containerRef.current) return;
    const now = Date.now();
    if (now - lastMoveRef.current < MOVE_COOLDOWN_MS) return;

    const rect = containerRef.current.getBoundingClientRect();
    const cursorX = event.clientX - rect.left;
    const cursorY = event.clientY - rect.top;
    const distance = Math.hypot(cursorX - noPos.x, cursorY - noPos.y);

    if (distance < AVOID_DISTANCE) {
      lastMoveRef.current = now;
      teleportNo(cursorX, cursorY);
    }
  };

  return (
    <div className="relative rounded-3xl border border-[#f4b8d6] bg-white/95 px-6 py-6 text-center shadow-[0_18px_60px_-35px_rgba(216,85,137,0.7)] backdrop-blur">
      {accepted ? (
        <div className="relative">
          <div className="confetti" aria-hidden="true">
            {pieces.map((piece) => (
              <span
                key={piece.id}
                className="confetti-piece"
                style={
                  {
                    "--x": piece.x,
                    "--color": piece.color,
                    "--size": piece.size,
                    "--delay": piece.delay,
                    "--duration": piece.duration,
                  } as CSSProperties
                }
              />
            ))}
          </div>
          <p className="font-[var(--font-playfair)] text-3xl text-[#d94c8f] sm:text-4xl">
            ееееей урааа!
          </p>
          <div className="mt-4 overflow-hidden rounded-2xl border border-[#f1b3d3] bg-[#ffe9f4]">
            <video
              src="/kiss.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="h-40 w-full object-cover sm:h-48"
            />
          </div>
        </div>
      ) : (
        <>
          <p className="font-[var(--font-playfair)] text-2xl text-[#d94c8f] sm:text-3xl">
            Will you be my valentine?
          </p>
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="relative mt-6 h-28 w-full"
          >
            <div className="absolute left-[30%] top-1/2 -translate-y-1/2">
              <button
                type="button"
                onClick={onAccept}
                className="rounded-full bg-[#e5486f] px-7 py-2 text-sm font-semibold uppercase tracking-widest text-white shadow-[0_16px_30px_-18px_rgba(197,55,102,0.8)] transition hover:bg-[#d63e65]"
                aria-label="Yes"
              >
                Yes
              </button>
            </div>
            <button
              ref={noRef}
              type="button"
              onMouseEnter={() => teleportNo(noPos.x, noPos.y)}
              style={{
                left: noPos.x,
                top: noPos.y,
                transform: "translate(-50%, -50%)",
              }}
              className="absolute rounded-full border border-[#c9b1bc] bg-[#ece8eb] px-6 py-2 text-sm font-semibold uppercase tracking-widest text-[#7c6b74] shadow-sm"
              aria-label="No"
            >
              No
            </button>
          </div>
          <p className="mt-4 text-sm uppercase tracking-[0.3em] text-[#e07aaa]">
            Choose wisely
          </p>
        </>
      )}
    </div>
  );
}
