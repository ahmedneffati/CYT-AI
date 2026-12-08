import { Link } from 'react-router-dom';
import Icon, { Check } from '../Icon.jsx';
import { SERVICES } from '../../lib/content.js';

export default function Services() {
  return (
    <section className="wrap rv" id="services">
      <div className="sh">
        <span className="badge pp" style={{ '--d': '.05s' }}>
          <i></i>Nos services
        </span>
        <h2 className="pp" style={{ '--d': '.15s' }}>
          Tout votre projet digital, <em>une seule équipe</em>
        </h2>
        <p className="pp" style={{ '--d': '.25s' }}>
          De la conception à la mise en ligne, CYT AI couvre chaque brique technologique de votre entreprise.
        </p>
      </div>
      <div className="sgrid">
        {SERVICES.map((s, i) => (
          <div key={s.title} className="sc2 pp" style={{ '--d': `${0.1 + i * 0.08}s` }}>
            <span className="ico" style={{ background: s.bg }}>
              <Icon name={s.icon} color={s.color} />
            </span>
            <small style={{ color: `color-mix(in srgb, ${s.color} 75%, var(--navy))` }}>{s.eyebrow}</small>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul>
              {s.points.map((p) => (
                <li key={p}>
                  <i style={{ background: `${s.color}1a` }}>
                    <Check color={s.color} />
                  </i>
                  {p}
                </li>
              ))}
            </ul>
            <Link className="more2" to={`/?service=${encodeURIComponent(s.service)}#contact`} style={{ color: `color-mix(in srgb, ${s.color} 75%, var(--navy))` }}>
              En savoir plus →
            </Link>
          </div>
        ))}
      </div>
      <p className="swipe">← Glissez pour voir les 8 services →</p>
    </section>
  );
}
