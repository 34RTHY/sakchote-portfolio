const paths = {
  right: "M4.5 12h15m0 0-6.75-6.75M19.5 12l-6.75 6.75",
  left: "M19.5 12h-15m0 0 6.75-6.75M4.5 12l6.75 6.75",
  down: "M12 4.5v15m0 0-6.75-6.75M12 19.5l6.75-6.75",
  out: "m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25",
} as const;

/** Drawn arrow, sized to the surrounding text; matches SocialIcon's 1.5 stroke. */
export default function Arrow({ dir, className = "" }: { dir: keyof typeof paths; className?: string }) {
  return (
    <svg
      className={`dir-${dir} inline-block w-[1em] h-[1em] align-[-0.125em] shrink-0 ${className}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path strokeLinecap="square" strokeLinejoin="miter" d={paths[dir]} />
    </svg>
  );
}
