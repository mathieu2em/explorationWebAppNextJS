"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function AboutMe() {
  const fr = useLanguage().language === "fr";
  return (
    <section id="about" className="studio-bio">
      <img src="/profile.jpg" loading="lazy" alt="Mathieu Perron" />
      <div>
        <small>{fr ? "À propos" : "About"}</small>
        <h2>
          Mathieu <i>Perron</i>
        </h2>
        <p>
          {fr
            ? "Je tatoue dans mon studio privé à Saint-Jean-de-Matha, surtout le soir. Je prends un ou deux projets par semaine. Ça me laisse le temps de dessiner et de réfléchir à la façon dont la pièce va suivre les lignes du corps."
            : "I tattoo in my private studio in Saint-Jean-de-Matha, mostly in the evening. I take on one or two projects a week so I have time to draw and think through how each piece will follow the shape of the body."}
        </p>
        <p>
          {fr
            ? "J’ai étudié les arts visuels, puis l’informatique. Le jour, je travaille en développement logiciel. À l’atelier, il m’arrive de modéliser une pièce en 3D pour qu’on puisse en voir le placement ensemble."
            : "I studied visual arts, then computer science. I work in software by day. In the studio, I sometimes model a piece in 3D so we can look at the placement together."}
        </p>
        <a className="studio-link" href="#contact">
          {fr ? "Parle-moi de ton projet" : "Tell me about your project"} ↗
        </a>
      </div>
    </section>
  );
}
