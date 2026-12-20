"use client";

import { useEffect, useState } from "react";

function readLang() {
  if (typeof document === "undefined") return "ko";
  const match = document.cookie.match(/(?:^|; )lang=([^;]+)/);
  return match?.[1] === "en" ? "en" : "ko";
}

export default function LanguageSwitch({ home = false }) {
  const [lang, setLang] = useState("ko");

  useEffect(() => {
    const current = readLang();
    setLang(current);
    document.documentElement.lang = current;
  }, []);

  const choose = (next) => {
    document.cookie = `lang=${next}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = next;
    window.location.reload();
  };

  return (
    <div className={`lang-switch${home ? " lang-switch--home" : ""}`} role="group" aria-label="Language">
      <button type="button" className={lang === "ko" ? "is-active" : ""} onClick={() => choose("ko")}>
        KO
      </button>
      <span aria-hidden="true">/</span>
      <button type="button" className={lang === "en" ? "is-active" : ""} onClick={() => choose("en")}>
        EN
      </button>
    </div>
  );
}
