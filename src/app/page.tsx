"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import QuickAccess from "@/components/QuickAccess";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import SectionDivider from "@/components/SectionDivider";
import History from "@/components/History";
import Architecture from "@/components/Architecture";
import DrishyaGallery from "@/components/DrishyaGallery";
import DarshanSchedule from "@/components/DarshanSchedule";
import DengiSeva from "@/components/DengiSeva";
import Utsavs from "@/components/Utsavs";
import AartiModal from "@/components/AartiModal";
import { BookOpenCheck, BellRing } from "lucide-react";
import { playTempleBell } from "@/utils/audio";
import { useLanguage } from "@/utils/useLanguage";
import mandirContent from "@/data/mandirContent.json";

export default function Home() {
  // Pure bilingual state (mr / en)
  const [currentLang, setCurrentLang] = useLanguage();
  const [aartiModalOpen, setAartiModalOpen] = useState(false);

  const { aartiCallout } = mandirContent;

  return (
    <div className="paper-texture min-h-screen flex flex-col bg-parchment text-maroon-950 pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0 print:pb-0">
      {/* 1. Header (Panchang Ticker, Bell Chime & Pure Bilingual Switcher) */}
      <Header
        currentLang={currentLang}
        onSelectLang={setCurrentLang}
        onOpenAarti={() => setAartiModalOpen(true)}
      />

      <main className="flex-1">
        {/* 2. Hero (4K Drone Video Background, Status & Heritage Stats) */}
        <Hero currentLang={currentLang} />

        {/* Quick access: timings / how to reach / donation / aarti */}
        <QuickAccess currentLang={currentLang} onOpenAarti={() => setAartiModalOpen(true)} />

        {/* 3. Darshan Schedule (Morning, Midday & Evening Aarti Ledger) */}
        <DarshanSchedule currentLang={currentLang} />

        <SectionDivider />

        {/* 4. History (Bilingual Sthala Purana and Stone Timeline) */}
        <History currentLang={currentLang} />

        {/* 5. Architecture (6 Basalt Interlocking Feature Cards) */}
        <Architecture currentLang={currentLang} />

        {/* 6. Drishya Gallery (Crowd-Free Visuals, 4K Drone Tour & Accessible Lightbox) */}
        <DrishyaGallery currentLang={currentLang} />

        {/* Digital Aarti Callout Banner (Full Bilingual) */}
        <section id="aarti-sangrah" className="print:hidden scroll-mt-24 py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-r from-maroon-900 via-maroon-800 to-maroon-950 rounded-3xl p-6 sm:p-10 text-white border border-amber-500/30 shadow-xl grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="text-sm sm:text-xs font-bold uppercase tracking-widest text-amber-300">
                {aartiCallout.badge[currentLang]}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-amber-50">
                {aartiCallout.title[currentLang]}
              </h3>
              <p className="text-base text-amber-100/80 leading-relaxed max-w-2xl">
                {aartiCallout.description[currentLang]}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                onClick={() => setAartiModalOpen(true)}
                className="w-full py-3.5 px-5 rounded-xl bg-amber-400 hover:bg-amber-300 text-maroon-950 font-bold text-sm transition flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <BookOpenCheck className="w-5 h-5" />
                <span>{aartiCallout.btnRead[currentLang]}</span>
              </button>
              <button
                onClick={() => playTempleBell()}
                className="w-full min-h-11 py-2.5 px-5 rounded-xl bg-white/10 hover:bg-white/20 text-amber-200 border border-amber-400/30 font-semibold text-sm transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <BellRing className="w-4 h-4 text-amber-300" />
                <span>{aartiCallout.btnBell[currentLang]}</span>
              </button>
            </div>
          </div>
        </section>

        {/* 7. Dengi & Seva (UPI QR Code, Official Trust Bank Ledger & WhatsApp Receipt Assistance) */}
        <DengiSeva currentLang={currentLang} />

        {/* 8. Utsavs & Visitor Etiquette Guide (Full Bilingual) */}
        <Utsavs currentLang={currentLang} />
      </main>

      {/* Footer (Full Bilingual) */}
      <Footer currentLang={currentLang} onOpenAarti={() => setAartiModalOpen(true)} />

      {/* Phone-only bottom bar: timings / directions / donation / aarti */}
      <MobileActionBar currentLang={currentLang} onOpenAarti={() => setAartiModalOpen(true)} />

      {/* Digital Aarti Sangrah Modal */}
      <AartiModal
        isOpen={aartiModalOpen}
        onClose={() => setAartiModalOpen(false)}
        currentLang={currentLang}
      />
    </div>
  );
}
