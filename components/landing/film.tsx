"use client";

import { X } from "lucide-react";
import { useRef } from "react";
import { Play } from "@/components/design/icons";
import s from "./landing.module.css";

/** Play button that opens the ORIZON film full screen. Nothing is downloaded until it is pressed. */
export function FilmButton({ className }: { className: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  function open() {
    dialog.current?.showModal();
    video.current?.play().catch(() => undefined);
  }

  return (
    <>
      <button type="button" className={className} onClick={open} aria-label="Play the ORIZON film">
        <Play />
      </button>
      <dialog
        ref={dialog}
        className={s.film}
        aria-label="ORIZON film"
        onClose={() => video.current?.pause()}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <video ref={video} controls loop muted playsInline preload="none" poster="/videos/hero-poster.jpg">
          <source src="/videos/hero-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/videos/hero.av1.mp4" type='video/mp4; codecs="av01.0.05M.10"' />
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <button type="button" onClick={() => dialog.current?.close()} aria-label="Close the film">
          <X strokeWidth={1.5} />
        </button>
      </dialog>
    </>
  );
}
