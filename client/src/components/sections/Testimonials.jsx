import { useRef } from 'react';

export default function Testimonials() {
  const track = useRef(null);
  const move = (d) => {
    const el = track.current;
    const card = el?.querySelector('.q');
    if (card) el.scrollBy({ left: d * (card.offsetWidth + 22), behavior: 'smooth' });
  };
  const onKey = (e) => {
    if (e.key === 'ArrowRight') move(1);
    if (e.key === 'ArrowLeft') move(-1);
  };
  return (
    <>
      <section className="wrap rv">
      <div className="tst">
      <div className="tst-h"><h2>Ce que disent nos clients</h2><div className="arr"><button type="button" onClick={() => move(-1)} aria-label="Précédent"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></button><button type="button" onClick={() => move(1)} aria-label="Suivant"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button></div></div>
      <p style={{ margin: "-18px 0 22px", fontSize: "13px", color: "var(--mut)" }}>Emplacements à remplir avec les vrais avis de vos clients.</p>
      <div className="track" ref={track} tabIndex={0} onKeyDown={onKey}>
      <div className="q pp" style={{ "--d": ".2s" }}><b>“</b><p>[Avis client 1 : ce que CYT AI a apporté à son projet.]</p><div className="who"><span></span><div>[Nom du client]<small>[Entreprise]</small></div></div></div>
      <div className="q pp" style={{ "--d": ".35s" }}><b>“</b><p>[Avis client 2 : résultat obtenu, qualité du suivi.]</p><div className="who"><span style={{ background: "#FFE4D6" }}></span><div>[Nom du client]<small>[Entreprise]</small></div></div></div>
      <div className="q pp" style={{ "--d": ".5s" }}><b>“</b><p>[Avis client 3 : délais, communication, accompagnement.]</p><div className="who"><span style={{ background: "#E7F7EE" }}></span><div>[Nom du client]<small>[Entreprise]</small></div></div></div>
      <div className="q pp" style={{ "--d": ".65s" }}><b>“</b><p>[Avis client 4.]</p><div className="who"><span style={{ background: "#F1E8FF" }}></span><div>[Nom du client]<small>[Entreprise]</small></div></div></div>
      </div>
      </div>
      </section>
    </>
  );
}
