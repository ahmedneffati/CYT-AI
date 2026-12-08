import { Link } from 'react-router-dom';
import { DemoPhone } from '../DemoMockups.jsx';
import { useDemos } from '../../hooks/useDemos.js';

export default function DemosLive() {
  const { demos } = useDemos();
  return (
    <section className="wrap rv" id="demos">
      <div className="dh">
        <div>
          <span className="badge pp">
            <i></i>Démos en direct
          </span>
          <h2 className="pp" style={{ '--d': '.1s' }}>
            <span className="live"></span>Testez nos réalisations.
          </h2>
        </div>
        <Link className="pill dark pp" style={{ '--d': '.2s', minHeight: 50 }} to="/demos">
          Découvrir toutes nos démos →
        </Link>
      </div>
      <div className="drow">
        {demos.map((d, i) => (
          <div key={d.slug} className="dcard pp" style={{ '--d': `${0.1 + i * 0.1}s` }}>
            <DemoPhone demo={d} />
            <div className="dmeta">
              <div>
                <small>{d.kind}</small>
                <b>{d.name}</b>
              </div>
              <Link className="try" to={`/demos#${d.slug}`}>
                Essayer ↗
              </Link>
            </div>
          </div>
        ))}
      </div>
      <p className="dnote">Projets, prix et données de démonstration.</p>
    </section>
  );
}
