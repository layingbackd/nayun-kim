"use client";

import { useEffect, useState } from "react";
import { UI } from "@/lib/locale";
import { youtubeId } from "@/lib/youtube";

function readLang() {
  if (typeof document === "undefined") return "ko";
  const match = document.cookie.match(/(?:^|; )lang=([^;]+)/);
  return match?.[1] === "en" ? "en" : "ko";
}

export default function LiveList({ items }) {
  const [activeId, setActiveId] = useState("");
  const [lang, setLang] = useState("ko");

  useEffect(() => {
    setLang(readLang());
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setActiveId("");
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = activeId ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeId]);

  return (
    <>
      <div className="live-stack">
        {items.map((item) => {
          const id = youtubeId(item.youtube);
          return (
            <a
              className="live-card"
              href={item.youtube || "#"}
              key={`${item.title}-${item.image}`}
              onClick={(event) => {
                if (!id) return;
                event.preventDefault();
                setActiveId(id);
              }}
            >
              <img src={item.image} alt="" />
              <span className="live-card__title">{item.title}</span>
            </a>
          );
        })}
      </div>

      <div
        className={`lightbox${activeId ? " is-open" : ""}`}
        aria-hidden={!activeId}
        onClick={(event) => {
          if (event.target === event.currentTarget) setActiveId("");
        }}
      >
        <button className="lightbox__close" type="button" onClick={() => setActiveId("")}>
          {UI[lang]?.menuClose || "Close"}
        </button>
        {activeId ? (
          <iframe
            className="lightbox__frame"
            title="Performance video"
            src={`https://www.youtube.com/embed/${activeId}?autoplay=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : null}
      </div>
    </>
  );
}
