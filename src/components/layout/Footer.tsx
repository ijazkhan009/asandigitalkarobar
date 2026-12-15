import Link from "next/link";
import { cacheLife } from "next/cache";
import { getSiteSettings } from "@/lib/site-settings";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 2c2.72 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.21.6 1.76 1.15.55.55.9 1.1 1.15 1.76.25.64.42 1.37.47 2.43.05 1.06.06 1.4.06 4.12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.15 1.76 4.9 4.9 0 0 1-1.76 1.15c-.64.25-1.37.42-2.43.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.76-1.15 4.9 4.9 0 0 1-1.15-1.76c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.21 1.15-1.76A4.9 4.9 0 0 1 5.44.53C6.08.28 6.81.11 7.87.06 8.94.01 9.28 0 12 0Zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.25A3.25 3.25 0 1 1 12 7a3.25 3.25 0 0 1 0 6.5ZM17.5 4a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M21.8 7.2a2.76 2.76 0 0 0-1.94-1.95C18.15 5 12 5 12 5s-6.15 0-7.86.25A2.76 2.76 0 0 0 2.2 7.2 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .2 4.8 2.76 2.76 0 0 0 1.94 1.95C5.85 19 12 19 12 19s6.15 0 7.86-.25a2.76 2.76 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.2-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z" />
    </svg>
  );
}

const SOCIAL_ICONS = {
  fb_url: { Icon: FacebookIcon, label: "Facebook" },
  insta_url: { Icon: InstagramIcon, label: "Instagram" },
  linkedin_url: { Icon: LinkedInIcon, label: "LinkedIn" },
  youtube_url: { Icon: YouTubeIcon, label: "YouTube" },
} as const;

export async function Footer() {
  const settings = await getSiteSettings();
  const year = await getCurrentYear();

  const socialLinks = (Object.keys(SOCIAL_ICONS) as Array<keyof typeof SOCIAL_ICONS>)
    .map((key) => ({ key, url: settings[key], ...SOCIAL_ICONS[key] }))
    .filter((entry) => Boolean(entry.url));

  return (
    <footer className="border-t border-border bg-surface-muted">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <p className="text-sm text-foreground/70">
          © {year} Asan Digital Karobar. All rights reserved.
        </p>

        {socialLinks.length > 0 && (
          <div className="flex items-center gap-4">
            {socialLinks.map(({ key, url, Icon, label }) => (
              <Link
                key={key}
                href={url!}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-foreground/60 transition-colors hover:text-brand-600"
              >
                <Icon />
              </Link>
            ))}
          </div>
        )}
      </div>
    </footer>
  );
}
