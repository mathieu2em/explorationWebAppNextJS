"use client";

import { useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

interface FormData {
  name: string;
  email: string;
  phone: string;
  tattooStyle: string;
  placement: string;
  size: string;
  description: string;
  referenceImages: string;
  budget: string;
  availability: string;
}

const emptyForm: FormData = {
  name: "",
  email: "",
  phone: "",
  tattooStyle: "",
  placement: "",
  size: "",
  description: "",
  referenceImages: "",
  budget: "",
  availability: "",
};

const choices = {
  tattooStyle: [
    ["J’ai une idée précise", "I have a clear idea"],
    ["J’ai quelques inspirations", "I have some references"],
    ["Recouvrir ou retoucher", "Cover-up or rework"],
    ["J’aimerais des conseils", "I’d like guidance"],
  ],
  size: [
    ["Petit", "Small"],
    ["Moyen", "Medium"],
    ["Grand", "Large"],
    ["À définir", "Not sure"],
  ],
  budget: [
    ["Moins de 300 $", "Under $300"],
    ["300 $ à 700 $", "$300 to $700"],
    ["700 $ et plus", "$700+"],
    ["À discuter", "Let’s discuss"],
  ],
  availability: [
    ["Soirs de semaine", "Weeknights"],
    ["Fin de semaine", "Weekend"],
    ["Flexible", "Flexible"],
  ],
};

const stages = [
  ["Ton idée", "Your idea"],
  ["Les détails", "Details"],
  ["Tes coordonnées", "Contact details"],
];

const fieldClass =
  "block w-full rounded-none bg-transparent py-3 border-b border-[#97948d] text-base text-[#171716] placeholder:text-[#716f69] focus:border-[#171716] focus:shadow-none";
const linkClass =
  "inline-flex min-h-11 items-center text-sm underline decoration-current underline-offset-[6px] hover:opacity-70";

export default function ContactForm() {
  const { language } = useLanguage();
  const fr = language === "fr";
  const heading = useRef<HTMLHeadingElement>(null);
  const [formData, setFormData] = useState<FormData>(emptyForm);
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [callback, setCallback] = useState(false);

  const goTo = (next: number, byPhone = callback) => {
    setStep(next);
    setCallback(byPhone);
    setSubmitStatus("idle");
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  };

  const updateField = (id: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
    setSubmitStatus("idle");
  };

  const submitPayload = async (payload: FormData) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Failed to send email");
      setSubmitStatus("success");
      setFormData(emptyForm);
      setStep(0);
      setCallback(false);
      heading.current?.scrollIntoView({ block: "start" });
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCallbackSubmit = () => {
    if (!formData.phone.trim()) return;

    const payload: FormData = {
      ...emptyForm,
      name:
        formData.name ||
        (language === "fr" ? "Client à rappeler" : "Callback request"),
      email: formData.email,
      phone: formData.phone,
      tattooStyle:
        language === "fr" ? "À discuter par téléphone" : "To discuss by phone",
      placement: language === "fr" ? "À discuter" : "To discuss",
      size: language === "fr" ? "À discuter" : "To discuss",
      description:
        language === "fr"
          ? "Le client souhaite être rappelé pour discuter du projet."
          : "The client skipped the questionnaire and requested a call to discuss the project.",
      availability:
        language === "fr" ? "À confirmer par téléphone" : "To confirm by phone",
    };

    submitPayload(payload);
  };

  const required: (keyof FormData)[][] = [
    ["tattooStyle", "description"],
    ["placement", "size"],
    ["name", "email"],
  ];
  const complete = callback
    ? !!formData.phone.trim()
    : required[step].every((key) => formData[key].trim() !== "");
  const last = step === stages.length - 1;
  const optional = (
    <span className="ml-2 text-xs text-[#68655f]">
      {fr ? "Facultatif" : "Optional"}
    </span>
  );

  function options(id: keyof typeof choices, title: string) {
    const mandatory = required[step].includes(id);
    return (
      <fieldset>
        <legend className="mb-3">
          {title}
          {!mandatory && optional}
        </legend>
        <div className="grid grid-cols-2 gap-2">
          {choices[id].map((pair) => {
            const selected = pair.includes(formData[id]);
            return (
              <button
                key={pair[0]}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  updateField(
                    id,
                    selected && !mandatory ? "" : pair[fr ? 0 : 1],
                  )
                }
                className={`min-h-12 border px-2 py-3 text-sm transition-colors ${
                  selected
                    ? "border-[#171716] bg-[#171716] text-[#f5f2eb]"
                    : "border-[#aaa69d] hover:border-[#171716]"
                }`}
              >
                {pair[fr ? 0 : 1]}
              </button>
            );
          })}
        </div>
      </fieldset>
    );
  }

  function input(
    id: "placement" | "name" | "email" | "phone",
    label: string,
    placeholder: string,
  ) {
    const mandatory = callback ? id === "phone" : required[step].includes(id);
    return (
      <label className="block">
        {label}
        {!mandatory && optional}
        <input
          name={id}
          type={id === "email" ? "email" : id === "phone" ? "tel" : "text"}
          autoComplete={
            id === "placement" ? "off" : id === "phone" ? "tel" : id
          }
          required={mandatory}
          className={fieldClass}
          placeholder={placeholder}
          value={formData[id]}
          onChange={(event) => updateField(id, event.target.value)}
        />
      </label>
    );
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#f5f2eb] px-[6%] py-16 text-[#171716] md:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] gap-9 lg:grid-cols-[2fr_3fr] lg:gap-[8vw]">
        <div>
          <h2 className="font-display text-[clamp(2.6rem,5vw,5.5rem)] font-normal leading-[1] tracking-[-0.04em]">
            {fr ? "Proposer " : "Start "}
            <i>{fr ? "un projet" : "a project"}</i>
          </h2>
          <p className="mb-3 mt-5 max-w-sm leading-relaxed text-[#585650]">
            {fr
              ? "Je tatoue surtout en soirée, sur rendez-vous, à Saint-Jean-de-Matha."
              : "I work mostly in the evenings, by appointment in Saint-Jean-de-Matha."}
          </p>
          <div className="flex flex-wrap items-center gap-x-7">
            <button
              className={linkClass}
              type="button"
              disabled={isSubmitting}
              onClick={() => goTo(step, !callback)}
            >
              {callback
                ? fr
                  ? "Retour au projet"
                  : "Back to project"
                : fr
                  ? "Demander un appel"
                  : "Request a call"}
            </button>
            <a
              className={linkClass}
              href="https://instagram.com/tattoomatha"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram{" "}
              <span className="ml-2" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (isSubmitting || !complete) return;
            if (callback) handleCallbackSubmit();
            else if (last) submitPayload(formData);
            else goTo(step + 1);
          }}
          className="min-w-0"
        >
          <h3
            tabIndex={-1}
            ref={heading}
            className="scroll-mt-28 border-t border-[#aba69d] pt-5 text-xs uppercase tracking-[0.18em] outline-none"
            aria-live="polite"
          >
            {callback ? (
              fr ? (
                "Par téléphone"
              ) : (
                "By phone"
              )
            ) : (
              <>
                <span className="mr-6 text-[#68655f]">0{step + 1} / 03</span>
                {stages[step][fr ? 0 : 1]}
              </>
            )}
          </h3>
          {submitStatus === "success" && (
            <p role="status" className="mt-6 font-display text-3xl italic">
              {fr
                ? "Merci, j’ai reçu ta demande. Je te reviens bientôt."
                : "Thank you, I received your request. I’ll be in touch soon."}
            </p>
          )}
          <fieldset
            key={callback ? "callback" : step}
            disabled={isSubmitting}
            className="mt-9 min-w-0 space-y-7 text-base"
          >
            {!callback && step === 0 && (
              <>
                {options(
                  "tattooStyle",
                  fr
                    ? "Où en es-tu dans ton projet?"
                    : "Where are you with your project?",
                )}
                <label className="block">
                  {fr
                    ? "Qu’aimerais-tu te faire tatouer?"
                    : "What would you like to get tattooed?"}
                  <textarea
                    className={fieldClass}
                    name="description"
                    required
                    rows={3}
                    placeholder={
                      fr
                        ? "Un corbeau en vol, en noir et gris…"
                        : "A raven in flight, in black and grey…"
                    }
                    value={formData.description}
                    onChange={(e) => updateField("description", e.target.value)}
                  />
                </label>
                <label className="block">
                  {fr ? "Images de référence" : "Reference images"}
                  {optional}
                  <textarea
                    className={fieldClass}
                    name="referenceImages"
                    rows={2}
                    placeholder={
                      fr
                        ? "Colle tes liens ici ou décris tes inspirations."
                        : "Paste links or describe your inspiration."
                    }
                    value={formData.referenceImages}
                    onChange={(e) =>
                      updateField("referenceImages", e.target.value)
                    }
                  />
                </label>
              </>
            )}
            {!callback && step === 1 && (
              <>
                {input(
                  "placement",
                  fr ? "Emplacement" : "Placement",
                  fr
                    ? "Intérieur de l’avant-bras gauche…"
                    : "Inside the left forearm…",
                )}
                {options(
                  "size",
                  fr ? "Taille approximative" : "Approximate size",
                )}
                {options("budget", "Budget")}
                {options(
                  "availability",
                  fr ? "Disponibilités" : "Availability",
                )}
              </>
            )}
            {(callback || last) && (
              <>
                {input(
                  "name",
                  fr ? "Nom" : "Name",
                  fr ? "Ton nom" : "Your name",
                )}
                {!callback &&
                  input(
                    "email",
                    fr ? "Courriel" : "Email",
                    fr ? "toi@exemple.com" : "you@example.com",
                  )}
                {input(
                  "phone",
                  fr ? "Téléphone" : "Phone",
                  fr ? "Ton numéro" : "Your number",
                )}
              </>
            )}
            {submitStatus === "error" && (
              <p role="alert" className="text-[#842a21]">
                {fr
                  ? "L’envoi a échoué. Réessaie ou écris-moi sur Instagram."
                  : "Sending failed. Try again or message me on Instagram."}
              </p>
            )}
            <div className="flex items-center justify-between gap-3">
              {(callback || step > 0) && (
                <button
                  type="button"
                  className={linkClass}
                  onClick={() =>
                    callback ? goTo(step, false) : goTo(step - 1)
                  }
                >
                  {fr ? "Retour" : "Back"}
                </button>
              )}
              <button
                type="submit"
                disabled={!complete || isSubmitting}
                className="ml-auto min-h-12 bg-[#171716] px-5 py-4 text-[11px] uppercase tracking-[0.14em] text-[#f5f2eb] transition-colors hover:bg-[#3c3934] disabled:cursor-not-allowed disabled:bg-[#69675f]"
              >
                {isSubmitting
                  ? fr
                    ? "Envoi…"
                    : "Sending…"
                  : callback
                    ? fr
                      ? "Demander un appel"
                      : "Request a call"
                    : last
                      ? fr
                        ? "Envoyer"
                        : "Send request"
                      : fr
                        ? "Continuer"
                        : "Continue"}
                <span aria-hidden="true" className="ml-5">
                  →
                </span>
              </button>
            </div>
          </fieldset>
        </form>
      </div>
    </section>
  );
}
