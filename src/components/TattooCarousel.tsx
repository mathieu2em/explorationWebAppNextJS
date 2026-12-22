"use client";

import { useState, useEffect, useRef } from "react";
import { FaTimes } from "react-icons/fa";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import type { Tattoo } from "../../sanity/lib/queries";

const newTattooImages = [
  {
    src: "/tattoos/brushstroke-rouge-noir-main.jpg",
    title: "Brushstroke Rouge et Noir",
    alt: "Tatouage abstrait style coups de pinceau rouge et noir sur le dessus de la main",
  },
  {
    src: "/tattoos/portrait-feminin-floral-mollet.jpg",
    title: "Portrait Féminin Floral",
    alt: "Tatouage noir et gris représentant un portrait féminin floral sur le mollet",
  },
];

// 🎨 FALLBACK DATA - Used if Sanity is not configured yet
// Once Sanity is set up, data will be fetched from CMS
const fallbackTattooImages = [
  {
    src: "/tattoos/epinette-noire-avant-bras.jpeg",
    title: "Épinette Noire",
    alt: "Épinette noire tatouée sur avant-bras avec détails réalistes",
  },
  {
    src: "/tattoos/dualite-emotionnelle-cuisse.jpeg",
    title: "Dualité Émotionnelle",
    alt: "Tatouage représentant la dualité émotionnelle sur la cuisse",
  },
  {
    src: "/tattoos/mandala-epaule.jpeg",
    title: "Mandala d'Épaule",
    alt: "Mandala géométrique détaillé sur l'épaule",
  },
  {
    src: "/tattoos/sacred-geometry-microrealism.jpeg",
    title: "Sacred Geometry",
    alt: "Géométrie sacrée en microréalisme",
  },
  {
    src: "/tattoos/colibri-et-fleur.jpeg",
    title: "Colibri et Fleur",
    alt: "Colibri en vol près d'une fleur délicate",
  },
  {
    src: "/tattoos/phoenix-cube-metatron.jpeg",
    title: "Phoenix & Cube de Métatron",
    alt: "Phoenix mythique avec cube de Métatron en géométrie sacrée",
  },
  {
    src: "/tattoos/bateau-viking.jpeg",
    title: "Bateau Viking",
    alt: "Drakkar viking naviguant sur les mers nordiques",
  },
  {
    src: "/tattoos/marguerite.jpeg",
    title: "Marguerite",
    alt: "Marguerite délicate en style botanique",
  },
  {
    src: "/tattoos/floral-mollet.jpeg",
    title: "Composition Florale",
    alt: "Composition florale artistique sur le mollet",
  },
  {
    src: "/tattoos/huitre-perle.jpeg",
    title: "Huître et Perle",
    alt: "Huître ouverte révélant une perle précieuse",
  },
  {
    src: "/tattoos/foret-nordique-avant-bras.jpeg",
    title: "Forêt Nordique",
    alt: "Paysage de forêt nordique sur l'avant-bras",
  },
  {
    src: "/tattoos/mandala-coude.jpeg",
    title: "Mandala du Coude",
    alt: "Mandala circulaire centré sur le coude",
  },
  {
    src: "/tattoos/memento-mori.jpeg",
    title: "Memento Mori",
    alt: "Rappel de la mortalité en style artistique",
  },
  {
    src: "/tattoos/mandala-sur-mollet.png",
    title: "Mandala sur Mollet",
    alt: "Grand mandala décoratif sur le mollet",
  },
  {
    src: "/tattoos/ginkgo-biloba.jpeg",
    title: "Feuille de Ginkgo Biloba",
    alt: "Feuille de Ginkgo Biloba en détail botanique",
  },
  {
    src: "/tattoos/agencement-avant-bras.jpeg",
    title: "Agencement Avant-Bras",
    alt: "Composition artistique agencée sur l'avant-bras",
  },
  {
    src: "/tattoos/chibi-manga.jpeg",
    title: "Chibi Manga",
    alt: "Personnage manga en style chibi",
  },
  {
    src: "/tattoos/fleur-cover.jpeg",
    title: "Fleur Cover",
    alt: "Fleur artistique en cover-up",
  },
  {
    src: "/tattoos/king.jpeg",
    title: "King",
    alt: "Symbole royal King",
  },
  {
    src: "/tattoos/queen.jpeg",
    title: "Queen",
    alt: "Symbole royal Queen",
  },
  {
    src: "/tattoos/memorial-a-ses-enfants.jpeg",
    title: "Mémorial à ses Enfants",
    alt: "Tatouage mémorial dédié aux enfants",
  },
  {
    src: "/tattoos/F11BD132-F024-4494-9E9A-E7AC79589293_4_5005_c.jpeg",
    title: "Tatouage Artistique 1",
    alt: "Tatouage artistique unique",
  },
  {
    src: "/tattoos/FDEA7EEE-D2E9-4E95-94B8-8C5241D596E6_1_105_c.jpeg",
    title: "Tatouage Artistique 2",
    alt: "Tatouage artistique créatif",
  },
];

type Piece = { src: string; title: string; alt: string };

const selection = [
  ["Étoile au sternum", "Sternum star"],
  ["La Création d’Adam", "The Creation of Adam"],
  ["Marguerite", "Daisy"],
  ["Feuille de Ginkgo Biloba", "Ginkgo leaf", "Ginkgo"],
  ["Huître et Perle", "Oyster and pearl", "Huître et perle"],
  ["Colibri et Fleur", "Hummingbird and flower", "Colibri et fleur"],
];

const focalPoints: Record<string, string> = {
  "Étoile au sternum": "center 66%",
  "La Création d’Adam": "center 12%",
  Marguerite: "center 45%",
};

function displayTitle(title: string, fr: boolean) {
  const item = selection.find(([name]) => name === title);
  if (item) return fr ? (item[2] ?? title) : item[1];
  if (fr) return title === "Épaule biomécanique" ? "Biomécanique" : title;
  return (
    (
      {
        "Corbeau en vol": "Raven in flight",
        "Épaule biomécanique": "Biomechanics",
        "Forêt Nordique": "Northern forest",
        "Phénix aux ailes déployées": "Phoenix",
      } as Record<string, string>
    )[title] ?? title
  );
}

function curate(pieces: Piece[]) {
  const chosen = selection
    .map(([name]) => pieces.find((piece) => piece.title === name))
    .filter((piece): piece is Piece => !!piece);
  return [...chosen, ...pieces.filter((piece) => !chosen.includes(piece))];
}

function ArtworkDialog({
  piece,
  dismiss,
}: {
  piece: Piece;
  dismiss: () => void;
}) {
  const { language } = useLanguage();
  const fr = language === "fr";
  const ref = useRef<HTMLDialogElement>(null);
  const [lens, setLens] = useState<React.CSSProperties | null>(null);

  useEffect(() => {
    const dialog = ref.current!;
    const previous = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
    };
  }, []);

  // Use the rendered image bounds, including after a phone rotates.
  function zoom(event: React.PointerEvent<HTMLImageElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const finger = event.pointerType !== "mouse";
    const radius = finger ? 60 : 90;
    const factor = finger ? 2 : 3;
    setLens({
      width: radius * 2,
      height: radius * 2,
      left: Math.min(
        innerWidth - radius * 2,
        Math.max(0, event.clientX - radius),
      ),
      top: Math.max(0, event.clientY - (finger ? radius * 2 + 12 : radius)),
      backgroundImage: `url("${piece.src}")`,
      backgroundSize: `${bounds.width * factor}px ${bounds.height * factor}px`,
      backgroundPosition: `${radius - x * factor}px ${radius - y * factor}px`,
    });
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="piece-title"
      className="m-auto bg-transparent p-0 text-[#f5f2eb] backdrop:bg-[#10100f]/95"
      onCancel={dismiss}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div className="flex flex-col items-center w-[90vw] max-w-4xl text-center">
        <button
          type="button"
          className="p-3 self-end"
          aria-label={fr ? "Fermer" : "Close"}
          onClick={dismiss}
        >
          <FaTimes size={20} />
        </button>
        <img
          src={piece.src}
          alt={piece.alt}
          className="block max-h-[63dvh] max-w-full cursor-crosshair touch-none select-none"
          draggable={false}
          onPointerDown={zoom}
          onPointerMove={zoom}
          onPointerLeave={() => setLens(null)}
          onPointerCancel={() => setLens(null)}
          onPointerUp={() => setLens(null)}
        />
        {lens && (
          <div
            aria-hidden
            className="fixed pointer-events-none rounded-full ring-2 ring-white bg-black bg-no-repeat"
            style={lens}
          />
        )}
        <h3 id="piece-title" className="font-display text-3xl italic mt-3">
          {displayTitle(piece.title, fr)}
        </h3>
        <p className="text-sm mt-1 max-w-xl" lang="fr">
          {piece.alt}
        </p>
        <p className="text-xs text-white/70 mt-2">
          {fr
            ? "Survole l’image ou glisse ton doigt pour agrandir."
            : "Hover or drag your finger to magnify."}
        </p>
      </div>
    </dialog>
  );
}

export default function TattooCarousel() {
  const { language } = useLanguage();
  const fr = language === "fr";
  const [selected, setSelected] = useState<Piece | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [tattoos, setTattoos] = useState<Piece[]>([]);

  useEffect(() => {
    let active = true;
    async function load() {
      let pieces: Piece[] = [];
      try {
        const result = await fetch("/api/portfolio");
        const data: Tattoo[] = result.ok ? await result.json() : [];
        pieces = data
          .filter((t) => t.image?.asset?.url)
          .map((t) => ({
            src: t.image.asset.url,
            title: t.title,
            alt: t.alt || t.title,
          }));
      } catch {
        // Keep the local portfolio available during a Sanity outage.
      }
      if (active)
        setTattoos(
          curate([
            ...newTattooImages,
            ...(pieces.length ? pieces : fallbackTattooImages),
          ]),
        );
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const visible = showAll ? tattoos : tattoos.slice(0, selection.length);

  return (
    <section
      id="featured"
      aria-labelledby="gallery-title"
      className="scroll-mt-16 bg-[#f5f2eb] text-[#211f1b] px-[6vw] pt-[34px] md:pt-[58px] pb-12 md:pb-20"
    >
      <div className="max-w-[1500px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-[22px] md:mb-[34px]">
          <h2
            id="gallery-title"
            className="font-display font-normal text-[clamp(30px,9.4vw,38px)] md:text-[64px] tracking-[-.04em] leading-none"
          >
            {fr ? (
              <>
                Pièces <i>choisies</i>
              </>
            ) : (
              <>
                Selected <i>works</i>
              </>
            )}
          </h2>
          {tattoos.length > selection.length && (
            <button
              type="button"
              className="text-xs md:text-sm py-2 border-b border-current flex items-center gap-2"
              onClick={() => setShowAll(!showAll)}
              aria-expanded={showAll}
              aria-controls="gallery-pieces"
            >
              {showAll
                ? fr
                  ? "Voir moins"
                  : "Show less"
                : fr
                  ? "Tout voir"
                  : "View all"}
              <svg aria-hidden width="14" height="14" viewBox="0 0 16 16">
                <path
                  d={showAll ? "M2 8H14" : "M2 14L14 2M3 2H14V13"}
                  stroke="currentColor"
                  fill="none"
                />
              </svg>
            </button>
          )}
        </div>
        <div
          id="gallery-pieces"
          aria-busy={!tattoos.length}
          className="grid grid-cols-2 md:grid-cols-3 gap-x-3 gap-y-6 md:gap-x-[22px] md:gap-y-10"
        >
          {!tattoos.length &&
            selection.map(([name]) => (
              <div
                key={name}
                className="aspect-[5/6] md:aspect-[.97] bg-black/5"
              />
            ))}
          {visible.map((piece) => (
            <button
              type="button"
              key={piece.src}
              className="group text-left self-start"
              aria-haspopup="dialog"
              onClick={() => setSelected(piece)}
            >
              <span className="relative block aspect-[5/6] md:aspect-[.97] overflow-hidden bg-black/5">
                <Image
                  src={
                    piece.src.startsWith("https://cdn.sanity.io/")
                      ? piece.src + "?w=960&fit=max&auto=format"
                      : piece.src
                  }
                  alt={piece.alt}
                  fill
                  className="object-cover grayscale sepia-[.12] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                  style={{
                    objectPosition: focalPoints[piece.title] ?? "center",
                  }}
                />
              </span>
              <span className="block mt-1.5 md:mt-3 font-display italic text-lg md:text-[23px] leading-tight">
                {displayTitle(piece.title, fr)}
              </span>
            </button>
          ))}
        </div>
        {showAll && (
          <button
            type="button"
            className="block mx-auto mt-8 border-b border-current text-sm py-2"
            onClick={() => {
              setShowAll(false);
              document.getElementById("featured")?.scrollIntoView();
            }}
          >
            {fr ? "Voir moins" : "Show less"} ↑
          </button>
        )}
      </div>
      {selected && (
        <ArtworkDialog piece={selected} dismiss={() => setSelected(null)} />
      )}
    </section>
  );
}
