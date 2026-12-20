"use client";

import { useEffect, useState } from "react";
import LanguageSwitch from "@/components/LanguageSwitch";
import { UI } from "@/lib/locale";

const DEFAULT_LINKS = [
  { href: "/about", label: "About" },
  { href: "/music", label: "Music" },
  { href: "/live", label: "Live & Performance" },
  { href: "/about#press", label: "EPK / Press Kit" },
  { href: "/contact", label: "Contact" },
];

function readLang() {
  if (typeof document === "undefined") return "ko";
  const match = document.cookie.match(/(?:^|; )lang=([^;]+)/);
  return match?.[1] === "en" ? "en" : "ko";
}

export default function SiteMenu({ home = false, logo = "/logo-red.svg", links = DEFAULT_LINKS }) {
  const menuLinks = links?.length ? links : DEFAULT_LINKS;
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("ko");
  const copy = UI[lang] || UI.ko;

  useEffect(() => {
    setLang(readLang());
  }, []);

  useEffect(() => {
    const site = document.getElementById("site");
    site?.classList.toggle("is-menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      site?.classList.remove("is-menu-open");
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`header${home ? " header--home" : ""}`}>
        <LanguageSwitch home={home} />
        {!home && (
          <a className="logo" href="/" aria-label="Nayun Kim — Home">
            <img src={logo} alt="Nayun Kim" width="330" height="102" />
          </a>
        )}
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menuOverlay"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-toggle__label">{open ? copy.close : copy.menu}</span>
        </button>
      </header>

      <nav
        className="menu"
        id="menuOverlay"
        aria-hidden={!open}
        aria-label="Site menu"
      >
        <ul className="menu__list">
          {menuLinks.map((link) => (
            <li key={`${link.href}-${link.label}`}>
              <a href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
