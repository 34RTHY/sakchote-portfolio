"use client";

import { useRouter } from "next/navigation";

/**
 * Makes a whole block behave like the link inside it, so a hover effect on the block never
 * promises a click that does nothing. It adds the hover-lift style (`.lift`) itself: use that
 * class nowhere else, so the hover and the click can never come apart. Real links and buttons inside keep working as usual,
 * selecting text does not navigate, and Ctrl or Cmd click opens a new tab.
 */
export default function CardLink({ href, id, className = "", children }: { href: string; id?: string; className?: string; children: React.ReactNode }) {
  const router = useRouter();

  function onClick(e: React.MouseEvent) {
    if ((e.target as HTMLElement).closest("a, button")) return;
    if (window.getSelection()?.toString()) return;
    if (e.metaKey || e.ctrlKey) window.open(href, "_blank", "noopener");
    else router.push(href);
  }

  return (
    <article id={id} className={`lift cursor-pointer ${className}`} onClick={onClick}>
      {children}
    </article>
  );
}
