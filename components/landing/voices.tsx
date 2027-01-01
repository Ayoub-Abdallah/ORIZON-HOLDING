"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { voices } from "@/lib/content";
import { Arrow } from "@/components/design/icons";
import s from "./landing.module.css";

const two = (n: number) => String(n).padStart(2, "0");

export function Voices() {
  const [index, setIndex] = useState(0);
  const voice = voices[index];

  return (
    <>
      <figure key={index} className={s.voice} aria-live="polite">
        <blockquote>
          <span className={s.quoteOpen} aria-hidden>
            “
          </span>
          {voice.quote}
          <span className={s.quoteClose} aria-hidden>
            ”
          </span>
        </blockquote>
        <figcaption>
          <strong>{voice.name}</strong>
          {voice.role}
        </figcaption>
      </figure>
      <div className={s.voiceNav}>
        <p>
          <b>{two(index + 1)}</b> / {two(voices.length)}
        </p>
        <Link href="/about" aria-label="Read more about our founder">
          <Plus strokeWidth={1.5} />
        </Link>
        <button type="button" onClick={() => setIndex((i) => (i + 1) % voices.length)} aria-label="Next quote">
          <Arrow />
        </button>
      </div>
    </>
  );
}
