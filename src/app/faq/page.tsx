"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiMinus, FiPlus } from "react-icons/fi";
import { useLanguage } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface FAQItem {
  question: string;
  answer: string | string[];
}

const faqData: Record<string, FAQItem[]> = {
  fr: [
    {
      question: "Combien coûte un tatouage?",
      answer: "Je facture 70 $ l’heure. Le prix final dépend de la taille, de la complexité et de l'emplacement de ton tatouage. Je te fournis toujours une estimation avant de commencer.",
    },
    {
      question: "Combien de temps dure une séance?",
      answer: "La durée varie selon le projet. Un petit tatouage peut prendre une à deux heures, tandis qu'une pièce plus élaborée peut nécessiter plusieurs séances de trois à quatre heures. Je te donnerai une estimation lors de la consultation.",
    },
    {
      question: "Comment me préparer avant mon rendez-vous?",
      answer: [
        "Mange un bon repas avant ta séance",
        "Reste bien hydraté(e) les jours précédant ton rendez-vous",
        "Évite l'alcool 24 h avant ta séance",
        "Ne prends pas de coup de soleil sur la zone à tatouer",
        "Dors bien la veille pour être en forme",
        "Porte des vêtements confortables qui permettent l'accès à la zone",
        "J'offre de la crème anesthésiante à mon studio pour ton confort",
      ],
    },
    {
      question: "Est-ce que ça fait mal?",
      answer: "La douleur varie selon l'emplacement et ta tolérance personnelle. Certaines zones sont plus sensibles (côtes, pieds, intérieur du bras). J'offre de la crème anesthésiante à mon studio pour réduire l'inconfort. La plupart des clients trouvent que c'est plus supportable qu'ils ne le pensaient!",
    },
    {
      question: "Comment prendre soin de mon nouveau tatouage?",
      answer: [
        "J'utilise et recommande la crème Tattoo Goo, disponible à mon studio",
        "Lave délicatement avec un savon antibactérien sans parfum",
        "Applique une fine couche de crème 2-3 fois par jour",
        "Évite les bains, piscines et saunas pendant 2-3 semaines",
        "Protège ton tatouage du soleil pendant la guérison et applique du SPF après",
        "Ne gratte pas et ne pèle pas la peau qui s'écaille",
        "La guérison complète prend environ 2-4 semaines",
      ],
    },
    {
      question: "Puis-je apporter mon propre design?",
      answer: "Oui. Une photo, un croquis ou quelques mots suffisent. On regarde ensemble comment adapter le dessin à l’endroit choisi. On peut aussi partir de zéro.",
    },
    {
      question: "Et si je dois annuler ou reporter ma séance?",
      answer: "Si tu dois reporter ton rendez-vous, préviens-moi au moins 48 h à l’avance. Les annulations de dernière minute répétées peuvent affecter tes futures réservations.",
    },
  ],
  en: [
    {
      question: "How much does a tattoo cost?",
      answer: "My hourly rate is $70/hour. The final price depends on the size, complexity, and placement of your tattoo. I always provide an estimate before starting.",
    },
    {
      question: "How long does a session last?",
      answer: "Duration varies by project. A small tattoo might take 1-2 hours, while a more elaborate piece may require multiple 3-4 hour sessions. I'll give you an estimate during the consultation.",
    },
    {
      question: "How should I prepare before my appointment?",
      answer: [
        "Eat a good meal before your session - don't come on an empty stomach!",
        "Stay well hydrated in the days leading up to your appointment",
        "Avoid alcohol 24h before your session",
        "Don't get sunburned on the area to be tattooed",
        "Get a good night's sleep to be in good shape",
        "Wear comfortable clothes that allow access to the area",
        "I offer numbing cream at my studio for your comfort",
      ],
    },
    {
      question: "Does it hurt?",
      answer: "Pain varies depending on location and your personal tolerance. Some areas are more sensitive (ribs, feet, inner arm). I offer numbing cream at my studio to reduce discomfort. Most clients find it more bearable than they expected!",
    },
    {
      question: "How do I take care of my new tattoo?",
      answer: [
        "I use and recommend Tattoo Goo cream, available at my studio",
        "Gently wash with fragrance-free antibacterial soap",
        "Apply a thin layer of cream 2-3 times daily",
        "Avoid baths, pools and saunas for 2-3 weeks",
        "Protect from sun during healing and apply SPF after",
        "Don't scratch or peel flaking skin",
        "Complete healing takes about 2-4 weeks",
      ],
    },
    {
      question: "Can I bring my own design?",
      answer: "Yes. Bring a photo, a sketch or a few words. We can adapt the drawing to the placement together or start from scratch.",
    },
    {
      question: "What are your cancellation policies?",
      answer: "If you need to reschedule your appointment, please let me know at least 48 hours in advance out of respect for my time. Repeated last-minute cancellations may affect your future bookings.",
    },
  ],
};

export default function FAQPage() {
  const { language } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const fr = language === "fr";
  const faqs = faqData[language] || faqData.fr;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#f5f2eb] px-[6%] py-14 text-[#211f1b] md:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <header className="lg:sticky lg:top-14">
            <p className="mb-5 text-[11px] uppercase tracking-[0.22em] text-[#645c50]">
              {fr ? "Informations pratiques" : "Studio guide"}
            </p>
            <h1 className="font-display text-[clamp(3.5rem,6vw,6rem)] font-normal leading-[0.95] tracking-[-0.045em]">
              {fr ? "Questions" : "Frequently asked"}
              <em className="block">{fr ? "fréquentes" : "questions"}</em>
            </h1>
            <Link href="/painmap" className="mt-8 inline-flex items-center gap-4 border-b border-current py-2 text-sm hover:text-[#685641]">
              {fr ? "Voir la carte de la douleur" : "Explore the pain map"}
              <FiArrowUpRight aria-hidden />
            </Link>
          </header>
          <div className="border-t border-black/30">
            {faqs.map(({ question, answer }, index) => {
              const open = openIndex === index;
              const Icon = open ? FiMinus : FiPlus;
              return (
                <div key={index} className="border-b border-black/20">
                  <h2>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="flex w-full items-center justify-between gap-5 py-6 text-left font-display text-[1.55rem] font-normal leading-tight tracking-tight hover:text-[#685641] md:text-3xl"
                    >
                      {question}
                      <Icon className="h-5 w-5 shrink-0" aria-hidden />
                    </button>
                  </h2>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="max-w-prose pb-7 text-[15px] leading-7 text-[#504c47] md:pr-10">
                          {Array.isArray(answer) ? (
                            <ul className="list-disc space-y-2 pl-4 marker:text-[#857660]">
                              {answer.map((line) => <li key={line}>{line}</li>)}
                            </ul>
                          ) : <p>{answer}</p>}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
              <h2 className="font-display text-3xl italic">{fr ? "Une autre question ?" : "Another question?"}</h2>
              <Link href="/#contact" className="inline-flex items-center gap-6 bg-[#171716] px-6 py-4 text-[11px] uppercase tracking-[0.16em] text-[#f5f2eb] hover:bg-[#433d35]">
                {fr ? "Écris-moi" : "Contact me"} <FiArrowUpRight size={16} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
