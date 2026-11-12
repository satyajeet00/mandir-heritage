"use client";

import React, { useState } from "react";
import { Sunrise, Flame, Moon, Share2, LucideIcon } from "lucide-react";
import mandirContent from "@/data/mandirContent.json";
import type { Language } from "./Header";
import SectionHeader from "./SectionHeader";
import Badge from "./Badge";

const iconMap: Record<string, LucideIcon> = {
  Sunrise,
  Flame,
  Moon,
};

interface DarshanScheduleProps {
  currentLang?: Language;
}

export default function DarshanSchedule({
  currentLang = "mr",
}: DarshanScheduleProps) {
  const { darshan, temple, hero } = mandirContent;
  const [copied, setCopied] = useState(false);

  // Web Share API where available (phones); otherwise copy the link to the clipboard
  const handleShare = async () => {
    const url = `${window.location.origin}${window.location.pathname}?lang=${currentLang}#darshan`;
    const data = {
      title: temple.name[currentLang],
      text: `${hero.deityCard.hours[currentLang]}\n${hero.nextAarti[currentLang]}`,
      url,
    };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
    } catch (e) {
      if ((e as DOMException).name === "AbortError") return; // user closed the share sheet
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      /* clipboard unavailable: nothing to do */
    }
  };

  return (
    <section id="darshan" className="scroll-mt-24 py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6">
      <p className="hidden print:block font-serif text-xl font-bold text-maroon-900 mb-4">
        {temple.name[currentLang]}
      </p>
      <SectionHeader
        badge={darshan.badge[currentLang]}
        title={darshan.heading[currentLang]}
        subtitle={darshan.subheading[currentLang]}
        className="mb-12"
      />

      {/* 3 Timing Cards */}
      <div className="grid sm:grid-cols-3 gap-6 items-stretch">
        {darshan.cards.map((card, idx) => {
          const Icon = iconMap[card.icon] || Flame;
          const isHighlight = card.highlight;

          return (
            <div
              key={idx}
              className={`rounded-2xl p-6 sm:p-7 transition-all flex flex-col justify-between print:break-inside-avoid ${
                isHighlight
                  ? "bg-gradient-to-b from-amber-50 to-white border-2 border-saffron-600 shadow-lg scale-102 ring-4 ring-amber-500/10"
                  : "bg-white border border-amber-900/15 shadow-sm hover:shadow-md"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Badge tone={isHighlight ? "solid" : "light"}>
                    {card.tag[currentLang]}
                  </Badge>
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isHighlight
                        ? "bg-saffron-100 text-saffron-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="font-serif text-xl font-bold text-maroon-900">
                  {card.title[currentLang]}
                </h3>

                <p className="font-serif font-bold text-saffron-700 text-lg sm:text-xl mt-1.5">
                  {card.time[currentLang]}
                </p>

                <p className="text-base text-gray-600 mt-3 leading-relaxed">
                  {card.description[currentLang]}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col items-center gap-2 print:hidden">
        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-xl border-2 border-saffron-700 text-saffron-700 font-semibold text-base cursor-pointer hover:bg-saffron-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-700 transition"
        >
          <Share2 className="w-5 h-5" />
          <span>{mandirContent.ui.shareTimings[currentLang]}</span>
        </button>
        <span role="status" aria-live="polite" className="min-h-6 text-sm text-saffron-700 font-semibold">
          {copied ? mandirContent.ui.linkCopied[currentLang] : ""}
        </span>
      </div>
    </section>
  );
}
