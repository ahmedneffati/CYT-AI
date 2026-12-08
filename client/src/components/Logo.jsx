/**
 * Logo CYT IA (fichiers SVG dans client/public).
 * onDark : version blanche pour les fonds sombres ou bleus (footer).
 * animated : léger fondu à l'apparition.
 */
export default function Logo({ size = 40, onDark = false, animated = false }) {
  return (
    <img
      className={`lg${animated ? ' lg-anim' : ''}`}
      src={onDark ? '/cytia-logo-white.svg' : '/cytia-logo.svg'}
      alt="CYT IA"
      style={{ '--lg-h': `${Math.round(size * 1.1)}px` }}
      draggable="false"
    />
  );
}
