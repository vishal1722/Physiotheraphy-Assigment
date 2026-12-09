export default function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" role="img" aria-label="Sanjeevani Physio logo">
      <rect width="32" height="32" rx="9" fill="#1b7f79" />
      <g fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="8" r="2.6" fill="#fff" stroke="none" />
        <path d="M8.5 11.5 L16 15 L23.5 11.5" />
        <path d="M16 15 V21.5" />
        <path d="M11.5 27 L16 21.5 L20.5 27" />
      </g>
    </svg>
  );
}