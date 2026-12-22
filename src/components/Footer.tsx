"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const fr = useLanguage().language === "fr";
  return (
    <footer className="studio-footer">
      <div>
        <Link href="/" className="font-display text-4xl">
          Mathieu <i>Perron</i>
        </Link>
        <a href="https://www.google.com/maps/dir/?api=1&destination=St-Jean-de-Matha,QC,Canada">
          Saint-Jean-de-Matha, Québec ↗
        </a>
      </div>
      <div>
        <Link href="/#featured">Portfolio</Link>
        <Link href="/#work">Instagram</Link>
        <Link href="/#contact">Contact</Link>
      </div>
      <div>
        <Link href="/painmap">{fr ? "Carte de la douleur" : "Pain map"}</Link>
        <Link href="/faq">FAQ</Link>
        <Link href="/privacy">{fr ? "Confidentialité" : "Privacy"}</Link>
        <Link href="/terms">{fr ? "Conditions" : "Terms"}</Link>
      </div>
      <div>
        <a href="https://instagram.com/tattoomatha">@tattoomatha ↗</a>
        <a href="https://tiktok.com/@mathieutattoomatha">TikTok ↗</a>
        <a href="https://www.facebook.com/mathieuperron1234">Facebook ↗</a>
        <small>© {new Date().getFullYear()} Mathieu Perron</small>
      </div>
    </footer>
  );
}
