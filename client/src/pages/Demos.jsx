import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import { DemoBrowser, DemoPhone } from '../components/DemoMockups.jsx';
import { Check } from '../components/Icon.jsx';
import { useDemos } from '../hooks/useDemos.js';
import { useReveal } from '../hooks/useReveal.js';

const CAT_COLORS = { Boutiques: '#5B6B2E', IA: '#0E7C86', IoT: '#F59E0B', Entreprises: '#4F46E5', Voyages: '#E2552D' };

function Preview({ demo, onClose }) {
  const [view, setView] = useState(window.innerWidth < 700 ? 'm' : 'd');
  const body = useRef(null);
  const closeBtn = useRef(null);
  const [box, setBox] = useState({ w: 800, h: 500 });

  useLayoutEffect(() => {
    const el = body.current;
    const fit = () => setBox({ w: el.clientWidth - 8, h: el.clientHeight - 8 });
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const prev = document.activeElement;
    closeBtn.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus?.();
    };
  }, [onClose]);

  const s = Math.min(1.1, box.h / 540, box.w / 260);
  return (
    <div className="mdl" role="dialog" aria-modal="true" aria-label={`Aperçu de ${demo.name}`} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="mbar">
        <b>{demo.name} · démo</b>
        <div className="seg">
          <button type="button" aria-pressed={view === 'd'} onClick={() => setView('d')}>
            Ordinateur
          </button>
          <button type="button" aria-pressed={view === 'm'} onClick={() => setView('m')}>
            Mobile
          </button>
        </div>
        <button className="mx" type="button" ref={closeBtn} onClick={onClose} aria-label="Fermer">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <div className="mbody" ref={body}>
        {view === 'd' ? (
          <DemoBrowser key="d" demo={demo} style={{ width: Math.min(box.w, 1200, ((box.h - 44) * 1000) / 600) }} />
        ) : (
          <div className="pw" style={{ width: 260 * s, height: 540 * s }}>
            <div style={{ transform: `scale(${s})`, transformOrigin: '0 0', position: 'absolute' }}>
              <DemoPhone demo={demo} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Demos() {
  const { demos } = useDemos();
  const { hash } = useLocation();
  const [cat, setCat] = useState('Tout');
  const [preview, setPreview] = useState(null);
  const [hit, setHit] = useState(null);
  const close = useCallback(() => setPreview(null), []);
  useReveal([demos, cat]);

  // Arrivée depuis "Essayer" (#slug) : met la démo en évidence.
  useEffect(() => {
    const slug = hash.slice(1);
    if (!slug) return;
    setHit(slug);
    const t = setTimeout(() => setHit(null), 2200);
    return () => clearTimeout(t);
  }, [hash]);

  const cats = ['Tout', ...new Set(demos.map((d) => d.category))];
  const shown = demos.filter((d) => cat === 'Tout' || d.category === cat);

  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>
      <Navbar />
      <header className="wrap dp-top">
        <div className="dp-crumb fu">
          <Link to="/">Accueil</Link> / <b style={{ color: 'var(--ink)' }}>Démos</b>
        </div>
        <div className="dp-eyb fu" style={{ '--d': '.05s' }}>
          Démos web, mobile, IA &amp; IoT
        </div>
        <div className="dp-grid">
          <h1 className="fu" style={{ '--d': '.1s' }}>
            Nos démos.
            <br />
            <span>Essayez-les</span>
            <i>.</i>
          </h1>
          <div className="dp-side fu" style={{ '--d': '.25s' }}>
            <p>Ouvrez chaque démo en version ordinateur ou mobile.</p>
            <div className="dp-flt">
              {cats.map((c) => (
                <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="wrap dp-list">
        {shown.map((d) => (
          <article key={d.slug} id={d.slug} className={`dp-card rv${hit === d.slug ? ' hit in' : ''}`}>
            <div className="dp-stage">
              <DemoBrowser demo={d} />
              <DemoPhone demo={d} />
            </div>
            <div className="dp-info">
              <div>
                <small>
                  <i style={{ background: CAT_COLORS[d.category] }}></i>
                  {d.category} · {d.kind}
                </small>
                <h2>{d.name}</h2>
                <p>{d.sub}</p>
              </div>
              <ul className="dp-fts">
                {d.features.map((f) => (
                  <li key={f}>
                    <Check color={d.theme.c1} size={16} width={3} />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="dp-acts">
                <button className="pill dark" type="button" onClick={() => setPreview(d)}>
                  Voir la démo ↗
                </button>
                <Link className="pill out" to={`/?demo=${encodeURIComponent(d.name)}#contact`}>
                  Je veux ce site
                </Link>
                <span className="note">{d.url}</span>
              </div>
            </div>
          </article>
        ))}
      </main>

      <section className="dp-more rv">
        <div>
          <h2>Et votre métier ? On le construit aussi.</h2>
          <p>Boutique, clinique, transport, école, industrie : décrivez votre besoin, on vous propose une démo sur mesure.</p>
        </div>
        <Link className="pill" style={{ background: '#fff', color: 'var(--ink)', minHeight: 52, padding: '0 28px' }} to="/#contact">
          Demander ma démo →
        </Link>
      </section>

      <footer className="dp-foot">
        <div className="wrap">
          <span>© {new Date().getFullYear()} CYT AI. Tous droits réservés.</span>
          <span>Projets, prix et données de démonstration.</span>
        </div>
      </footer>

      {preview && <Preview demo={preview} onClose={close} />}
    </div>
  );
}
