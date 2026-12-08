/**
 * Logo CYT AI (fichiers SVG dans client/public).
 * size     : hauteur en px (largeur automatique).
 * onDark   : version blanche pour les fonds sombres (footer).
 * tagline  : version avec le slogan « Create your tech with AI » ; sinon version compacte.
 * animated : léger fondu à l'apparition.
 */
const FILES = {
  compact: ['/cyt-ai-logo-compact.svg', '/cyt-ai-logo-compact-white.svg'],
  tagline: ['/cyt-ai-logo.svg', '/cyt-ai-logo-white.svg'],
};

export default function Logo({ size = 40, onDark = false, animated = false, tagline = false }) {
  const src = FILES[tagline ? 'tagline' : 'compact'][onDark ? 1 : 0];
  return (
    <img
      className={`lg${tagline ? ' lg-tagline' : ''}${animated ? ' lg-anim' : ''}`}
      src={src}
      alt="CYT AI"
      style={{ '--lg-h': `${size}px` }}
      draggable="false"
    />
  );
}
