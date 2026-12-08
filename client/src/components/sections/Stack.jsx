import { useState } from 'react';
import { STACK, STACK_COLORS } from '../../lib/content.js';

export default function Stack() {
  const [cat, setCat] = useState('Tous');
  const tabs = ['Tous', ...Object.keys(STACK_COLORS)];
  return (
    <section className="wrap rv" id="stack">
      <div className="sh">
        <span className="badge pp">
          <i></i>Technologies
        </span>
        <h2 className="pp" style={{ '--d': '.1s' }}>
          Notre <em>stack technique</em>
        </h2>
        <p className="pp" style={{ '--d': '.2s' }}>
          Des outils modernes et éprouvés, choisis selon votre projet.
        </p>
      </div>
      <div className="tabs pp" style={{ '--d': '.25s' }}>
        {tabs.map((t) => (
          <button key={t} type="button" aria-pressed={cat === t} onClick={() => setCat(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="stk">
        {STACK.map(([name, c], i) => (
          <div key={name} className={`pp${cat !== 'Tous' && c !== cat ? ' out' : ''}`} style={{ '--d': `${0.1 + i * 0.04}s` }}>
            <i style={{ background: STACK_COLORS[c] }}></i>
            {name}
            <small>{c}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
