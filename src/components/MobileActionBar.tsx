"use client";

import React from "react";
import { Clock, MapPin, HeartHandshake, BookOpen, LucideIcon } from "lucide-react";
import mandirContent from "@/data/mandirContent.json";
import type { Language } from "./Header";

interface MobileActionBarProps {
  currentLang: Language;
  onOpenAarti: () => void;
}

/** Phone-only bar fixed to the bottom of the screen: the four things visitors look for, one tap from anywhere. */
export default function MobileActionBar({ currentLang, onOpenAarti }: MobileActionBarProps) {
  const i18n = mandirContent.i18n[currentLang];
  const { ui } = mandirContent;

  const items: { href?: string; label: string; Icon: LucideIcon; onClick?: () => void }[] = [
    { href: "#darshan", label: ui.footerDarshanTitle[currentLang], Icon: Clock },
    { href: "#visit", label: i18n.navVisit, Icon: MapPin },
    { href: "#dengi", label: ui.donationSeva[currentLang], Icon: HeartHandshake },
    { label: ui.barAarti[currentLang], Icon: BookOpen, onClick: onOpenAarti },
  ];

  const itemClass =
    "flex h-full w-full flex-col items-center justify-center gap-1 px-1 py-1.5 text-center text-[13px] font-semibold leading-tight text-maroon-900 active:bg-amber-100 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-saffron-700";

  return (
    <nav
      aria-label={ui.quickLinks[currentLang]}
      className="mobile-action-bar print:hidden lg:hidden fixed inset-x-0 bottom-0 z-30 bg-parchment/95 backdrop-blur-md border-t border-amber-900/15 shadow-[0_-4px_16px_rgba(45,6,6,0.08)] pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="grid grid-cols-4 h-16">
        {items.map(({ href, label, Icon, onClick }) => (
          <li key={label} className="min-w-0">
            {href ? (
              <a href={href} className={itemClass}>
                <Icon className="w-5 h-5 shrink-0 text-saffron-700" aria-hidden />
                <span className="line-clamp-2">{label}</span>
              </a>
            ) : (
              <button type="button" onClick={onClick} className={itemClass}>
                <Icon className="w-5 h-5 shrink-0 text-saffron-700" aria-hidden />
                <span className="line-clamp-2">{label}</span>
              </button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
