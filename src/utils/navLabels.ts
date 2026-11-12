import mandirContent from "@/data/mandirContent.json";
import type { Language } from "@/utils/useLanguage";

/** Section ids in page order; the header nav and the footer links both follow this. */
export const NAV_ORDER = [
  "darshan",
  "history",
  "architecture",
  "gallery",
  "dengi",
  "utsavs",
  "visit",
] as const;

export type NavId = (typeof NAV_ORDER)[number];

/** Single source of the nav link labels (reuses existing strings only). */
export function getNavLabels(lang: Language): Record<NavId, string> & { btnAarti: string } {
  const i18n = mandirContent.i18n[lang];
  return {
    darshan: i18n.navDarshan,
    history: i18n.navHeritage,
    architecture: i18n.navArch,
    gallery: mandirContent.ui.visualGallery[lang],
    dengi: mandirContent.ui.donationSeva[lang],
    utsavs: i18n.navUtsav,
    visit: i18n.navVisit,
    btnAarti: i18n.btnAarti,
  };
}
