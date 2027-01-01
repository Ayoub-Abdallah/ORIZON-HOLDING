"use client";

import { useEffect, useState } from "react";
import s from "./landing.module.css";

const words = ["deploy", "think", "design", "build", "scale"];

/** The closing word of the headline rotates, one letter fading in after another. */
export function RotatingWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % words.length), 3400);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <span className="sr-only">deploy</span>
      <span key={index} aria-hidden>
        {words[index].split("").map((letter, i) => (
          <span key={i} className={s.letter} style={{ animationDelay: `${i * 45}ms` }}>
            {letter}
          </span>
        ))}
      </span>
    </>
  );
}
