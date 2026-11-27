"use client";

import React from "react";
import { MapPin, Phone, ArrowUp } from "lucide-react";
import mandirContent from "@/data/mandirContent.json";
import { NAV_ORDER, getNavLabels } from "@/utils/navLabels";
import { isRealPhone } from "@/utils/phone";
import type { Language } from "./Header";

interface FooterProps {
  currentLang: Language;
  onOpenAarti: () => void;
}

const linkClass =
  "flex w-full items-center min-h-11 py-1 text-left text-base text-amber-200 hover:text-white transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300";

/** The blessing is authored as "|| text ||". Pipes are drawn tightly with CSS only; the string is untouched. */
function Blessing({ text }: { text: string }) {
  const m = text.match(/^(\|+)(\s*[\s\S]*?\s*)(\|+)$/);
  if (!m) return <>{text}</>;
  return (
    <>
      <span className="tracking-[-0.18em]">{m[1]}</span>
      {m[2]}
      <span className="tracking-[-0.18em]">{m[3]}</span>
    </>
  );
}

export default function Footer({ currentLang, onOpenAarti }: FooterProps) {
  const { footer, temple, hero, visitorGuide, dengi, ui } = mandirContent;
  const labels = getNavLabels(currentLang);
  // hide the phone row while it is still the all-zero dummy number
  const hasPhone = isRealPhone(temple.phone);

  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <footer className="print:hidden relative bg-maroon-950 text-amber-100/80 pt-16 pb-8 lg:pt-20 lg:pb-10 px-4 sm:px-6">
      {/* F1: gold rule with a centred OM medallion overlapping the top edge */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full shimmer-gold flex items-center justify-center border-2 border-amber-400 shadow-md text-amber-300 font-serif text-xl font-bold"
      >
        ॐ
      </div>

      <div className="max-w-7xl mx-auto">
        {/* F2: blessing */}
        <p className="font-serif text-lg text-amber-300 text-center mb-12 text-balance">
          <Blessing text={footer.blessing[currentLang]} />
        </p>

        {/* F3: identity | darshan + contact | quick links */}
        <div className="grid gap-10 lg:grid-cols-3 text-left">
          <div className="space-y-3">
            <p className="font-serif text-xl font-bold text-amber-100 leading-snug text-balance">
              {temple.name[currentLang]}
            </p>
            <p className="text-base font-semibold text-amber-300/90">{temple.subName[currentLang]}</p>
            <p className="text-base text-amber-300/80">{temple.trustTag[currentLang]}</p>
            <p className="text-base text-amber-200/75">{temple.address[currentLang]}</p>
            <a
              href={temple.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-11 px-4 py-2.5 rounded-xl border-2 border-amber-400/70 text-amber-200 hover:bg-amber-500/10 hover:text-white font-semibold text-base transition"
            >
              <MapPin className="w-5 h-5 shrink-0" />
              <span>{visitorGuide.mapsBtn[currentLang]}</span>
            </a>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-lg font-bold text-amber-100">
              {ui.footerDarshanTitle[currentLang]}
            </h2>
            <p className="text-base text-amber-200/75">{hero.deityCard.hours[currentLang]}</p>
            <p className="text-base text-amber-200/75">{hero.nextAarti[currentLang]}</p>
            {hasPhone && (
              <a
                href={`tel:${temple.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 min-h-11 text-base font-semibold text-amber-200 hover:text-white transition"
              >
                <Phone className="w-5 h-5 shrink-0" />
                <span>
                  {visitorGuide.callLabel[currentLang]}: {temple.phone}
                </span>
              </a>
            )}
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-lg font-bold text-amber-100">
              {ui.quickLinks[currentLang]}
            </h2>
            <ul className="grid grid-cols-2 gap-x-6">
              {NAV_ORDER.map((id) => (
                <li key={id} className="border-b border-amber-900/40">
                  <a href={`#${id}`} className={linkClass}>
                    {labels[id]}
                  </a>
                </li>
              ))}
              <li className="border-b border-amber-900/40">
                <button type="button" onClick={onOpenAarti} className={linkClass}>
                  {labels.btnAarti}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* F4: donation strip */}
        <div className="mt-12 rounded-2xl bg-maroon-900/70 border border-amber-500/20 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-base text-amber-100">{dengi.heading[currentLang]}</p>
          <a
            href="#dengi"
            className="inline-flex items-center justify-center min-h-11 px-6 py-2.5 rounded-xl bg-saffron-700 hover:bg-saffron-800 text-white font-bold text-base transition shrink-0"
          >
            {ui.donationSeva[currentLang]}
          </a>
        </div>

        {/* F5: bottom bar */}
        <div className="mt-8 pt-6 border-t border-amber-900/40 flex flex-wrap items-center justify-between gap-4 text-sm text-amber-200/75">
          <p>{footer.copyright[currentLang]}</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 min-h-11 px-3 text-amber-200 hover:text-white font-semibold cursor-pointer transition"
          >
            <ArrowUp className="w-4 h-4" />
            <span>{ui.backToTop[currentLang]}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
