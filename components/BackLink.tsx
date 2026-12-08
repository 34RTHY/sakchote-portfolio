"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

/**
 * A breadcrumb link that behaves like the browser's Back button when the visitor actually came
 * from that page, so they land on the exact spot they left. Otherwise it is a normal link.
 */
export default function BackLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  const router = useRouter();

  function onClick(e: React.MouseEvent) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // new tab or window: normal link
    let prev: string | null = null;
    try {
      prev = sessionStorage.getItem("prev-path");
    } catch {}
    if (prev === href.split("#")[0] && window.history.length > 1) {
      e.preventDefault();
      router.back();
    }
  }

  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}
