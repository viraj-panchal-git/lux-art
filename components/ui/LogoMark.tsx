/** Crisp interlocking LL monogram for navigation */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 68 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Silver L */}
      <path
        fill="#C9C9C9"
        d="M31 6h8v35h18v8H31V6Z"
      />
      {/* Champagne L */}
      <path
        fill="#C7B08A"
        d="M12 4h8v37h22v8H12V4Z"
      />
      {/* Fine serif tops */}
      <rect x="10" y="4" width="12" height="1.5" fill="#C7B08A" />
      <rect x="29" y="6" width="12" height="1.5" fill="#C9C9C9" />
      {/* Fine serif feet */}
      <rect x="12" y="47.5" width="32" height="1.5" fill="#C7B08A" />
      <rect x="31" y="47.5" width="28" height="1.5" fill="#C9C9C9" />
    </svg>
  );
}
