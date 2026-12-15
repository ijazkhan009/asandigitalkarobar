import type { Metadata } from "next";
import type { ReactNode } from "react";

// Everything under /admin depends on the signed-in user's session (cookies),
// so there's no meaningful static shell to prerender here — opt the whole
// subtree out of Cache Components' static-shell requirement.
export const instant = false;

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return children;
}
