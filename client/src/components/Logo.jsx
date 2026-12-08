import { useId } from 'react';

/**
 * Logo CYT AI — concept « Neural Path » :
 * C, Y et T tracés d'un seul trait comme un réseau de neurones, cœur orange = l'IA.
 * onDark : nœuds blancs (fond sombre/bleu) ; sinon nœuds encre (fond clair).
 */
export function LogoMark({ size = 40, onDark = false, animated = false, tile = false }) {
  const id = useId().replace(/:/g, '');
  const node = onDark || tile ? '#FFFFFF' : '#121826';
  const mark = (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" className={animated ? 'lg-anim' : undefined}>
      <defs>
        <linearGradient id={`lg${id}`} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3B82F6" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <g stroke={`url(#lg${id})`} strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round">
        <path className="lg-draw" d="M27 18 A16 16 0 1 0 27 46" />
        <path className="lg-draw" d="M27 18 L35 30 L43 18 M35 30 L35 46" />
        <path className="lg-draw" d="M43 18 L57 18 M50 18 L50 46" />
      </g>
      <g className="lg-nodes" fill={node}>
        <circle cx="27" cy="18" r="3.4" />
        <circle cx="43" cy="18" r="3.4" />
        <circle cx="27" cy="46" r="2.6" />
        <circle cx="35" cy="46" r="2.6" />
        <circle cx="50" cy="46" r="2.6" />
        <circle cx="57" cy="18" r="2.6" />
      </g>
      <circle className="lg-core" cx="35" cy="30" r="4.6" fill="#FF6B2C" />
    </svg>
  );
  if (!tile) return mark;
  return (
    <span className="lg-tile" style={{ width: size * 1.3, height: size * 1.3, borderRadius: size * 0.34 }}>
      {mark}
    </span>
  );
}

export default function Logo({ size = 40, onDark = false, animated = false }) {
  return (
    <span className="lg" style={{ fontSize: size * 0.62 }}>
      <LogoMark size={size} onDark={onDark} animated={animated} />
      <span className={`lg-word${onDark ? ' on-dark' : ''}`}>AI</span>
    </span>
  );
}
