// Production URL. NEXT_PUBLIC_SITE_URL wins when set; otherwise Vercel's own production domain
// (its shortest custom domain, or the .vercel.app one), which Vercel sets at build time.
// The last fallback is a PLACEHOLDER that scripts/check-launch.mjs rejects.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://rammal-placeholder.example.org");
