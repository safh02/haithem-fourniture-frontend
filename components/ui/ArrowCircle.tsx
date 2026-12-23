// Small circled arrow used inside buttons and text links. Mirrors in RTL.
export default function ArrowCircle({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      className={`h-[18px] w-[18px] flex-shrink-0 flip-rtl ${className}`}
    >
      <circle cx="10" cy="10" r="9.4" />
      <path d="M6 10h8M10.8 6.8 14 10l-3.2 3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
