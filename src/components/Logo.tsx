export function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M2 30 13 2h6L8 30Z" fill="currentColor" />
      <path d="M30 30 23.6 13.7 20.6 21.6 24 30Z" fill="currentColor" />
      <path d="M13 2h6l4.6 11.7-3 7.900L16 9.700Z" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 1.600" />
      <path d="M8 21.500h14" stroke="currentColor" strokeWidth="1.600" />
    </svg>
  );
}
