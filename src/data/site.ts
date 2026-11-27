// Production URL, in order of preference:
// 1. NEXT_PUBLIC_SITE_URL when set explicitly.
// 2. On Vercel, the project's production domain (VERCEL_PROJECT_PRODUCTION_URL). Until a custom
//    domain is bought it reports the default project domain (mandir-heritage.vercel.app), so we use
//    our chosen free address instead; a real custom domain takes over automatically once added.
// 3. A PLACEHOLDER that scripts/check-launch.mjs rejects.
const FREE_DOMAIN = "rammal.vercel.app";
const vercelProductionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelProductionDomain
    ? `https://${vercelProductionDomain.endsWith(".vercel.app") ? FREE_DOMAIN : vercelProductionDomain}`
    : "https://rammal-placeholder.example.org");
