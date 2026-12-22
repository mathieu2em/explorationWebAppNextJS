"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const { language, setLanguage } = useLanguage();
  const fr = language === "fr";
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);

  return (
    <header
      className={`studio-nav ${path === "/" ? "over-photo" : ""} ${open ? "menu-open" : ""}`}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="nav-row">
        <Link
          className="signature"
          href="/"
          aria-label="Mathieu Perron"
          onClick={() => setOpen(false)}
        >
          M<i>P</i>
        </Link>
        <button
          ref={toggle}
          type="button"
          className="toggle"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="main-links"
          onClick={() => setOpen(!open)}
        >
          <span />
        </button>
        <nav
          id="main-links"
          aria-label={fr ? "Navigation principale" : "Main navigation"}
        >
          {[
            ["/#featured", "Portfolio"],
            ["/#about", fr ? "À propos" : "About"],
            ["/painmap", fr ? "Douleur" : "Pain map"],
            ["/faq", "FAQ"],
            ["/#contact", fr ? "Proposer un projet" : "Start a project"],
          ].map(([href, label]) => (
            <Link
              href={href}
              key={href}
              onClick={() => setOpen(false)}
              className={href === "/#contact" ? "studio-link" : ""}
            >
              {label}
              {href === "/#contact" && <span aria-hidden> ↗</span>}
            </Link>
          ))}
          <button
            type="button"
            lang={fr ? "en" : "fr"}
            aria-label={fr ? "English" : "Français"}
            onClick={() => setLanguage(fr ? "en" : "fr")}
          >
            {fr ? "EN" : "FR"}
          </button>
        </nav>
      </div>
    </header>
  );
}
