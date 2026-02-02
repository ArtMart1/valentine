import type { CSSProperties } from "react";

const hearts = [
  {
    id: 1,
    x: "6%",
    y: "10%",
    size: "48px",
    color: "#ffd3e6",
    opacity: 0.5,
    blur: "0px",
    float: "10s",
    delay: "0s",
  },
  {
    id: 2,
    x: "82%",
    y: "12%",
    size: "34px",
    color: "#ffb8d8",
    opacity: 0.55,
    blur: "0px",
    float: "12s",
    delay: "1s",
  },
  {
    id: 3,
    x: "16%",
    y: "34%",
    size: "28px",
    color: "#ffc4de",
    opacity: 0.45,
    blur: "1px",
    float: "9s",
    delay: "2s",
  },
  {
    id: 4,
    x: "72%",
    y: "38%",
    size: "56px",
    color: "#ffd0e5",
    opacity: 0.35,
    blur: "2px",
    float: "11s",
    delay: "0.5s",
  },
  {
    id: 5,
    x: "10%",
    y: "70%",
    size: "40px",
    color: "#ffb6d6",
    opacity: 0.4,
    blur: "0px",
    float: "13s",
    delay: "1.5s",
  },
  {
    id: 6,
    x: "86%",
    y: "72%",
    size: "26px",
    color: "#ffcfe5",
    opacity: 0.5,
    blur: "1px",
    float: "8s",
    delay: "2.2s",
  },
  {
    id: 7,
    x: "50%",
    y: "6%",
    size: "22px",
    color: "#ffd9ea",
    opacity: 0.5,
    blur: "0px",
    float: "14s",
    delay: "0.8s",
  },
  {
    id: 8,
    x: "46%",
    y: "82%",
    size: "52px",
    color: "#ffc3dc",
    opacity: 0.3,
    blur: "2px",
    float: "12s",
    delay: "1.2s",
  },
];

export default function HeartsBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="heart"
          style={
            {
              "--x": heart.x,
              "--y": heart.y,
              "--size": heart.size,
              "--color": heart.color,
              "--opacity": heart.opacity,
              "--blur": heart.blur,
              "--float": heart.float,
              "--delay": heart.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
