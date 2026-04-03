import type { SVGProps } from 'react'

interface HeroProps extends SVGProps<SVGSVGElement> {
  mood?: 'happy' | 'excited' | 'thinking'
}

export const Hero = ({ mood = 'happy', className, ...props }: HeroProps) => {
  const mouthPath =
    mood === 'thinking'
      ? 'M48 54C54 50 66 50 72 54'
      : mood === 'excited'
        ? 'M46 52C54 62 66 62 74 52'
        : 'M48 52C54 58 66 58 72 52'

  const eyebrowOffset = mood === 'thinking' ? -2 : mood === 'excited' ? -3 : 0
  const blushOpacity = mood === 'excited' ? 0.28 : 0.16

  return (
    <svg
      viewBox="0 0 120 180"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path d="M20 115L10 168L44 146L20 115Z" fill="#EF476F" opacity="0.82" />
      <path d="M100 115L110 168L76 146L100 115Z" fill="#EF476F" opacity="0.82" />
      <circle cx="60" cy="40" r="28" fill="#C58A61" />
      <path d="M31 34C34 20 45 10 60 10C75 10 86 20 89 34C76 28 43 27 31 34Z" fill="#2E2B3D" />
      <ellipse cx="45" cy="39" rx="4.5" ry="6" fill="#1A1A2E" />
      <ellipse cx="74" cy="39" rx="4.5" ry="6" fill="#1A1A2E" />
      <ellipse cx="38" cy="48" rx="8" ry="5" fill="#EF476F" opacity={blushOpacity} />
      <ellipse cx="82" cy="48" rx="8" ry="5" fill="#EF476F" opacity={blushOpacity} />
      <path d={`M39 ${28 + eyebrowOffset}C42 ${24 + eyebrowOffset} 49 ${24 + eyebrowOffset} 52 ${28 + eyebrowOffset}`} stroke="#2E2B3D" strokeWidth="3" strokeLinecap="round" />
      <path d={`M68 ${28 + eyebrowOffset}C71 ${24 + eyebrowOffset} 78 ${24 + eyebrowOffset} 81 ${28 + eyebrowOffset}`} stroke="#2E2B3D" strokeWidth="3" strokeLinecap="round" />
      <path d={mouthPath} stroke="#7A2E3E" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="34" y="70" width="52" height="60" rx="22" fill="#FFD166" />
      <rect x="43" y="80" width="34" height="34" rx="14" fill="#FFF8F0" opacity="0.64" />
      <path d="M60 78L68 94H52L60 78Z" fill="#EF476F" />
      <path d="M30 82C21 88 19 102 26 111" stroke="#C58A61" strokeWidth="10" strokeLinecap="round" />
      <path d="M90 82C99 88 101 102 94 111" stroke="#C58A61" strokeWidth="10" strokeLinecap="round" />
      <path d="M49 128L42 168" stroke="#2E2B3D" strokeWidth="10" strokeLinecap="round" />
      <path d="M71 128L78 168" stroke="#2E2B3D" strokeWidth="10" strokeLinecap="round" />
      <path d="M40 170H53" stroke="#FFD166" strokeWidth="8" strokeLinecap="round" />
      <path d="M67 170H80" stroke="#FFD166" strokeWidth="8" strokeLinecap="round" />
      {mood === 'excited' && (
        <>
          <path d="M14 46L18 36L22 46L32 50L22 54L18 64L14 54L4 50L14 46Z" fill="#FFD166" />
          <path d="M99 24L102 17L105 24L112 27L105 30L102 37L99 30L92 27L99 24Z" fill="#FFF8F0" />
        </>
      )}
      {mood === 'thinking' && <circle cx="92" cy="32" r="6" fill="#FFF8F0" opacity="0.9" />}
    </svg>
  )
}
