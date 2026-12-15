// Falls back to the free Vercel subdomain until a custom domain is live.
// Set NEXT_PUBLIC_SITE_URL in the deployment's environment variables once
// the real URL (custom domain or actual *.vercel.app) is known.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://asandigitalkarobar.vercel.app";
