import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { heroArt, itemArt } from '../lib/demoArt.js';

const themeVars = (theme = {}) => Object.fromEntries(Object.entries(theme).map(([k, v]) => [`--${k}`, v]));
const Art = ({ html, className }) => <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;

function Item({ demo, item }) {
  return (
    <div className="dm-it">
      <Art className="im" html={itemArt(item.icon, demo.theme.c1, demo.theme.soft)} />
      <b>{item.title}</b>
      <small>
        <span>Démo</span>
        <strong>{item.meta}</strong>
      </small>
    </div>
  );
}

const Title = ({ html, inline }) => <h4 dangerouslySetInnerHTML={{ __html: inline ? html.replace(/<br>/g, ' ') : html }} />;

/** Téléphone dont l'écran défile tout seul, comme si quelqu'un parcourait le projet. */
export function DemoPhone({ demo }) {
  const vp = useRef(null);
  const delay = useMemo(() => `${-Math.round(Math.random() * 90) / 10}s`, []);

  // Calcule la distance de défilement (hauteur du contenu - hauteur de l'écran).
  useEffect(() => {
    const el = vp.current;
    if (!el) return;
    const fit = () => {
      const flow = el.firstElementChild;
      flow.style.setProperty('--dist', `${Math.max(0, flow.scrollHeight - el.clientHeight)}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [demo]);

  return (
    <div className="phm" style={themeVars(demo.theme)}>
      <div className="sc">
        <div className="dm-top">
          <span className="dm-logo">
            <i></i>
            {demo.name}
          </span>
          <span className="dm-chip">Démo</span>
        </div>
        <div className="dm-vp" ref={vp} style={{ '--dl': delay }}>
          <div className="dm-flow">
            <div className="dm-hero">
              <Title html={demo.title} inline />
              <p>{demo.sub}</p>
              <span className="dm-cta">{demo.cta} →</span>
            </div>
            <Art className="dm-art" html={heroArt(demo.hero, demo.theme.c1)} />
            <div className="dm-stats">
              {demo.stats.map((s) => (
                <div key={s.label}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <div className="dm-h">
              Populaire<span>Voir tout ›</span>
            </div>
            <div className="dm-items">
              {demo.items.map((it) => (
                <Item key={it.title} demo={demo} item={it} />
              ))}
            </div>
            <div className="dm-h">
              Pourquoi nous ?<span></span>
            </div>
            <div className="dm-feats">
              {demo.features.map((f) => (
                <div key={f}>
                  <i>✓</i>
                  {f}
                </div>
              ))}
            </div>
            <div className="dm-promo">
              <b>{demo.cta}</b>
              <span>Réponse rapide · {demo.name}</span>
              <em>→</em>
            </div>
            <div className="dm-foot">© {demo.name} · site de démonstration</div>
          </div>
          <span className="dm-touch"></span>
        </div>
        <div className="dm-nav">
          <i></i>
          <i></i>
          <b></b>
          <i></i>
          <i></i>
        </div>
      </div>
    </div>
  );
}

/** Navigateur (version ordinateur) : page de 1000×600 réduite à la largeur disponible. */
export function DemoBrowser({ demo, style }) {
  const vp = useRef(null);
  useLayoutEffect(() => {
    const el = vp.current;
    if (!el) return;
    const fit = () => (el.firstElementChild.style.transform = `scale(${el.clientWidth / 1000})`);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="brw" style={style}>
      <div className="brw-bar">
        <i></i>
        <i></i>
        <i></i>
        <span>{demo.url}</span>
        <b className="dm-demo">DÉMO</b>
      </div>
      <div className="brw-vp" ref={vp}>
        <div className="brw-pg" style={themeVars(demo.theme)}>
          <div className="bp-nav">
            <span className="dm-logo">
              <i></i>
              {demo.name}
            </span>
            <a>Accueil</a>
            <a>Catalogue</a>
            <a>À propos</a>
            <a>Contact</a>
            <span className="dm-cta">{demo.cta}</span>
          </div>
          <div className="bp-hero">
            <div>
              <span className="dm-chip">Démo · {demo.kind}</span>
              <Title html={demo.title} />
              <p>{demo.sub}</p>
              <span className="dm-cta">{demo.cta} →</span>
              <div className="bp-st">
                {demo.stats.map((s) => (
                  <div key={s.label}>
                    <b>{s.value}</b>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <Art className="bp-art" html={heroArt(demo.hero, demo.theme.c1)} />
          </div>
          <div className="bp-items">
            {demo.items.map((it) => (
              <Item key={it.title} demo={demo} item={it} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
