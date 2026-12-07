"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

interface ImageLightboxProps {
  src: string;
  alt: string;
  children: React.ReactNode;
}

export default function ImageLightbox({ src, alt, children }: ImageLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => {
    setIsOpen(true);
    document.body.classList.add("overflow-hidden");
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    document.body.classList.remove("overflow-hidden");
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, close]);

  // Clean up on unmount
  useEffect(() => {
    return () => document.body.classList.remove("overflow-hidden");
  }, []);

  return (
    <>
      <div
        onClick={open}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Enlarge: ${alt}`}
        className="cursor-zoom-in"
      >
        {children}
      </div>

      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[9998] flex items-center justify-center p-4 md:p-10 transition-opacity duration-200 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={close}
        aria-hidden={!isOpen}
      >
        <div className="absolute inset-0 bg-paper/95" />

        <button
          onClick={close}
          className="absolute top-4 right-4 z-10 border-2 border-rule bg-paper text-ink px-3 py-1.5 text-sm font-bold uppercase tracking-wide hover:bg-ink hover:text-paper transition-colors"
          aria-label="Close enlarged image"
          tabIndex={isOpen ? 0 : -1}
        >
          Close ✕
        </button>

        <div
          className="relative w-full h-full max-w-6xl max-h-[82vh] border-[1.5px] border-rule bg-paper-2"
          onClick={(e) => e.stopPropagation()}
        >
          {isOpen && (
            <Image src={src} alt={alt} fill className="object-contain p-3" sizes="(max-width: 768px) 100vw, 90vw" />
          )}
        </div>

        {alt && (
          <p className="absolute bottom-4 left-4 right-4 text-sm text-ink-2 text-center">{alt}</p>
        )}
      </div>
    </>
  );
}
