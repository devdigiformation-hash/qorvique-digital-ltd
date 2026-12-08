"use client";

import { useEffect, useRef } from "react";

export function AmbientHeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const ensurePlay = () => {
      if (mq.matches || document.visibilityState !== "visible") return;
      video.defaultMuted = true;
      video.muted = true;
      if (video.paused) {
        video.play().catch(() => {});
      }
    };

    ensurePlay();

    const onVisibility = () => ensurePlay();
    const onPause = () => {
      if (!mq.matches && document.visibilityState === "visible") {
        window.setTimeout(ensurePlay, 120);
      }
    };
    const onMotionChange = () => {
      if (mq.matches) {
        video.pause();
      } else {
        ensurePlay();
      }
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              if (entries[0]?.isIntersecting) {
                ensurePlay();
              }
            },
            { threshold: 0.05 }
          )
        : null;

    observer?.observe(video);
    document.addEventListener("visibilitychange", onVisibility);
    video.addEventListener("canplay", ensurePlay);
    video.addEventListener("pause", onPause);
    mq.addEventListener("change", onMotionChange);

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      video.removeEventListener("canplay", ensurePlay);
      video.removeEventListener("pause", onPause);
      mq.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster="/images/hero/hero-showcase.webp"
      aria-label="Ambient QORVIQUE home, workspace and garden showcase video"
      className="q-hero-video w-full h-full object-cover block motion-reduce:hidden pointer-events-none"
    >
      <source src="/videos/qorvique-hero-showcase.mp4" type="video/mp4" />
    </video>
  );
}
