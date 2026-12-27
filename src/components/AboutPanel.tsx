"use client";

import { useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { toDisplayText } from "@/lib/text";

interface AboutPanelProps {
  isOpen: boolean;
  onClose: () => void;
  lang: "es" | "en" | "eu";
}

const CLOSE_LABELS = { es: "Cerrar", en: "Close", eu: "Itxi" };

const CONTENT = {
  es: {
    title: "SOBRE EL PROYECTO",
    subtitle: "ESPACIO OTEIZA — LABORATORIO DIGITAL",
    projectTitle: "El Proyecto",
    projectText: "Espacio Oteiza es un laboratorio cartográfico digital dedicado a la investigación del vacío y la desocupación espacial en la obra del escultor vasco Jorge Oteiza (1908–2003). Este prototipo geolocaliza sus monumentos públicos más significativos y piezas clave de su laboratorio experimental, explorando la relación indisoluble entre la escultura, el espacio sagrado y el paisaje natural.",
    theoryTitle: "El vacío y el Propósito Experimental",
    theoryText: "Para Oteiza, la escultura no llena el espacio con masa: lo desocupa. Su Propósito Experimental culminó en 1958-59 con las conclusiones experimentales, entre ellas las cajas vacías y las cajas metafísicas, que no son lo mismo. En 1959 dio por conclusa su creación escultórica experimental y pasó a la teoría, la poesía y la acción cultural.",
    biographyTitle: "Jorge Oteiza (1908–2003)",
    biographyText: "Nacido en Orio, Oteiza fue uno de los artistas y teóricos más influyentes de la vanguardia del siglo XX. Ganador del Gran Premio de Escultura en la Bienal de São Paulo (1957), su trabajo abarcó no solo la escultura en hierro, piedra y tizas, sino también la poesía, la arquitectura, la antropología y la política cultural vasca.",
    readMore: "Leer más en Wikipedia",
    footer: "Prototipo de Investigación Estética v1.0 — 2026"
  },
  en: {
    title: "ABOUT THE PROJECT",
    subtitle: "OTEIZA SPACE — DIGITAL LABORATORY",
    projectTitle: "The Project",
    projectText: "Oteiza Space is a digital cartographic laboratory dedicated to the research of empty space and spatial de-occupation in the work of the Basque sculptor Jorge Oteiza (1908–2003). This prototype geolocates his most significant public monuments and key pieces of his experimental laboratory, exploring the indissoluble relationship between sculpture, sacred space, and the natural landscape.",
    theoryTitle: "The void and the Experimental Programme",
    theoryText: "For Oteiza, sculpture does not fill space with mass: it de-occupies it. His Experimental Programme culminated in 1958-59 in the experimental conclusions, among them the empty boxes and the metaphysical boxes, which are not the same thing. In 1959 he concluded his experimental sculptural work and turned to theory, poetry and cultural action.",
    biographyTitle: "Jorge Oteiza (1908–2003)",
    biographyText: "Born in Orio, Oteiza was one of the most influential artists and theorists of the 20th-century avant-garde. Winner of the Grand Prize for Sculpture at the São Paulo Biennial (1957), his work spanned not only sculpture in iron, stone, and chalk, but also poetry, architecture, anthropology, and Basque cultural politics.",
    readMore: "Read more on Wikipedia",
    footer: "Aesthetic Research Prototype v1.0 — 2026"
  },
  eu: {
    title: "PROIEKTUARI BURUZ",
    subtitle: "OTEIZA ESPAZIOA — LABORATEGI DIGITALA",
    projectTitle: "Proiektua",
    projectText: "Oteiza Espazioa Jorge Oteiza (1908–2003) euskal eskultorearen lanean hutsunea eta espazioaren desokupazioa ikertzeko laborategi kartografiko digitala da. Prototipo honek bere monumentu publiko esanguratsuenak eta bere laborategi esperimentaleko lan nagusiak geolokalizatzen ditu, eskulturaren, espazio sakratuaren eta paisaia naturalaren arteko harreman disolbaezina arakatuz.",
    theoryTitle: "Hutsunea eta Propósito Esperimentala",
    theoryText: "Oteizarentzat, eskulturak ez du espazioa masaz betetzen: desokupatu egiten du. Bere Propósito Esperimentala 1958-59an amaitu zen konklusio esperimentalekin, besteak beste kutxa hutsak eta kutxa metafisikoak, ez baitira gauza bera. 1959an bere eskultura-sorkuntza esperimentala amaitutzat eman zuen eta teoriara, poesiara eta ekintza kulturalean pasatu zen.",
    biographyTitle: "Jorge Oteiza (1908–2003)",
    biographyText: "Orion jaioa, Oteiza XX. mendeko abangoardiako artista eta teoriko garrantzitsuenetarikoa izan zen. São Pauloko Biurtekoan Eskultura Sari Nagusia irabazi zuen (1957). Bere lanak burdinazko, harrizko eta tizas egindako eskultura ez ezik, olerkigintza, arkitektura, antropologia eta euskal kultura-politika ere jorratu zituen.",
    readMore: "Gehiago irakurri Wikipedian",
    footer: "Ikerketa Estetikoaren Prototipoa v1.0 — 2026"
  }
};

export default function AboutPanel({ isOpen, onClose, lang }: AboutPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const t = CONTENT[lang];

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => {
      previouslyFocused?.focus?.();
    };
  }, [isOpen]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
      return;
    }

    if (e.key === "Tab" && panelRef.current) {
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm z-50 flex justify-start pointer-events-auto transition-colors duration-500"
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-panel-title"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 200 }}
            className="w-full sm:w-125 md:w-150 bg-offwhite h-full shadow-2xl p-8 md:p-12 flex flex-col justify-between overflow-y-auto transition-colors duration-500 oteiza-grain"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
          >
            <div className="flex flex-col">
              {/* Close Button */}
              <div className="flex justify-end mb-8">
                <button
                  ref={closeRef}
                  onClick={onClose}
                  aria-label={CLOSE_LABELS[lang]}
                  className="p-2 text-concrete hover:text-rust transition-colors border border-charcoal/10 hover:border-charcoal/30 rounded-full cursor-pointer"
                >
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>

              {/* Title Section */}
              <div className="mb-10">
                <span className="text-[10px] uppercase tracking-[0.3em] text-rust font-bold block mb-2 transition-colors duration-500">
                  {t.title}
                </span>
                <h2 id="about-panel-title" className="text-3xl md:text-4xl font-display tracking-tight text-charcoal leading-tight transition-colors duration-500">
                  {toDisplayText(t.subtitle)}
                </h2>
                <div className="w-16 h-0.5 bg-rust mt-4 transition-colors duration-500" />
              </div>

              {/* Content Sections */}
              <div className="flex flex-col gap-8 pr-2">
                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] text-concrete font-bold mb-3 transition-colors duration-500">
                    {toDisplayText(t.projectTitle)}
                  </h3>
                  <p className="text-sm leading-relaxed text-charcoal/80 font-light text-justify transition-colors duration-500">
                    {t.projectText}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] text-concrete font-bold mb-3 transition-colors duration-500">
                    {toDisplayText(t.theoryTitle)}
                  </h3>
                  <p className="text-sm leading-relaxed text-charcoal/80 font-light text-justify transition-colors duration-500">
                    {t.theoryText}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] text-concrete font-bold mb-3 transition-colors duration-500">
                    {toDisplayText(t.biographyTitle)}
                  </h3>
                  <div className="flex flex-col gap-4">
                    <div className="relative h-[200px] bg-charcoal/5 border border-charcoal/10 overflow-hidden group/img transition-colors duration-500">
                      <Image
                        src="/images/oteiza.jpg"
                        alt="Jorge Oteiza"
                        fill
                        sizes="(max-width: 640px) 100vw, 600px"
                        fetchPriority="low"
                        className="object-cover grayscale filter transition-all duration-1000 group-hover/img:grayscale-0"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-700" />
                    </div>
                    <p className="text-sm leading-relaxed text-charcoal/80 font-light text-justify transition-colors duration-500">
                      {t.biographyText}
                    </p>
                    <a 
                      href={
                        lang === "en"
                          ? "https://en.wikipedia.org/wiki/Jorge_Oteiza"
                          : lang === "eu"
                            ? "https://eu.wikipedia.org/wiki/Jorge_Oteiza"
                            : "https://es.wikipedia.org/wiki/Jorge_de_Oteiza"
                      } 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[10px] uppercase tracking-[0.2em] text-rust hover:text-charcoal font-bold self-start transition-colors duration-300 border-b border-rust/30 hover:border-charcoal/30 pb-0.5"
                    >
                      {t.readMore} →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Geometric Art & Footer */}
            <div className="mt-12 pt-8 border-t border-charcoal/10 flex flex-col gap-4 transition-colors duration-500">
              <div className="flex items-center justify-between">
                {/* Minimalistic Oteiza Cube sketch */}
                <div className="w-10 h-10 border border-concrete/40 relative flex items-center justify-center rotate-6">
                  <div className="absolute w-6 h-6 border border-rust/40 -rotate-12 translate-x-1 translate-y-1" />
                  <span className="text-[7px] text-concrete/60 font-mono">0</span>
                </div>
                <span className="text-[9px] uppercase tracking-[0.15em] text-concrete font-medium transition-colors duration-500">
                  {t.footer}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <a 
                  href="https://mendiak.github.io/portfolio/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[9px] uppercase tracking-[0.15em] text-concrete/50 hover:text-rust transition-colors duration-300 font-medium"
                >
                  {lang === "eu" ? "Egilea" : lang === "en" ? "By" : "Por"} Mikel Aramendia
                </a>
                <div>
                  <a href="https://www.buymeacoffee.com/Mendiak" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-2.5 py-1 text-concrete/60 hover:text-rust border border-concrete/20 hover:border-rust/40 transition-all duration-300 rounded-sm">
                    <span className="text-[12px]">☕</span>
                    <span className="text-[8px] uppercase tracking-[0.15em] font-medium">Buy me a coffee</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
