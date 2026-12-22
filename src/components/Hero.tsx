"use client";

import { useLanguage } from "@/context/LanguageContext";

const photo =
  "https://cdn.sanity.io/images/frkrubiu/production/d440dd675a1bb49d1249a8a433df4406d593c387-3072x4096.jpg";

export default function Hero() {
  const fr = useLanguage().language === "fr";
  return (
    <section className="studio-hero">
      <img
        src={photo + "?w=1200&auto=format"}
        alt={
          fr
            ? "Les mains de Michel-Ange tatouées dans le dos"
            : "Michelangelo’s hands tattooed on a back"
        }
        srcSet={[720, 1200, 1800, 2400]
          .map((w) => photo + "?w=" + w + "&auto=format " + w + "w")
          .join(", ")}
        sizes="(max-width: 760px) 100vw, 64vw"
        fetchPriority="high"
      />
      <div className="intro">
        <p>
          {fr ? "Tatoueur" : "Tattoo artist"} &nbsp; / &nbsp;
          Saint-Jean-de-Matha
        </p>
        <h1>
          Mathieu
          <br />
          <i>Perron</i>
        </h1>
        <a href="#featured">
          {fr ? "Voir le portfolio" : "View portfolio"}
          <span aria-hidden>↓</span>
        </a>
      </div>
      <div className="photo-credit">
        <p>
          {fr
            ? "Studio privé · Sur rendez-vous"
            : "Private studio · By appointment"}
        </p>
        <i>
          {fr ? "La Création d’Adam" : "The Creation of Adam"} &nbsp; / &nbsp;
          2026
        </i>
      </div>
    </section>
  );
}
