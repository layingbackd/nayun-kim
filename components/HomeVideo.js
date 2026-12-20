"use client";

import { useEffect, useRef, useState } from "react";

export default function HomeVideo({ video, poster }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !video) return undefined;
    setReady(false);
    const markReady = () => setReady(true);
    el.addEventListener("loadeddata", markReady);
    el.addEventListener("canplay", markReady);
    el.play().catch(() => {});
    if (el.readyState >= 2) markReady();
    return () => {
      el.removeEventListener("loadeddata", markReady);
      el.removeEventListener("canplay", markReady);
    };
  }, [video]);

  if (!video) return null;

  return (
    <video
      ref={ref}
      className={`bg__video${ready ? " is-ready" : ""}`}
      src={video}
      autoPlay
      muted
      loop
      playsInline
      poster={poster}
    />
  );
}
