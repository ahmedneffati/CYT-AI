import { useState } from 'react';

export default function MapSection() {
  const [msg, setMsg] = useState('');
  const onSearch = (e) => {
    e.preventDefault();
    const f = e.currentTarget.elements;
    setMsg(`Parfait : ${f.service.value} pour ${f.size.value}. Remplissez le formulaire de contact, on vous répond vite.`);
    setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 900);
  };
  return (
    <>
      <section className="wrap rv" id="map">
      <div className="map">
      <div className="world"><div className="dots"></div>
      <div className="pin pp" style={{ "--d": ".2s", left: "8%", top: "18%" }}><div className="fl" style={{ "--f": "-1s", display: "flex", flexDirection: "column", alignItems: "center" }}><div className="b" style={{ width: "56px", height: "56px", background: "var(--violet)" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18" /></svg></div><i></i><s></s></div></div>
      <div className="pin pp" style={{ "--d": ".35s", left: "38%", top: "30%" }}><div className="fl" style={{ "--f": "-2s", display: "flex", flexDirection: "column", alignItems: "center" }}><div className="b" style={{ width: "84px", height: "84px", background: "var(--amber)" }}><svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /><path d="M12 8v5M9.5 10.5h5" /></svg></div><i></i><s></s></div></div>
      <div className="pin pp" style={{ "--d": ".5s", left: "70%", top: "8%" }}><div className="fl" style={{ "--f": "-.5s", display: "flex", flexDirection: "column", alignItems: "center" }}><div className="b" style={{ width: "58px", height: "58px", background: "#16A34A" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg></div><i></i><s></s></div></div>
      <div className="pin pp" style={{ "--d": ".65s", left: "20%", top: "60%" }}><div className="fl" style={{ "--f": "-3s", display: "flex", flexDirection: "column", alignItems: "center" }}><div className="b" style={{ width: "50px", height: "50px", background: "#0EA5E9" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="5" cy="5" r="2.5" /><circle cx="19" cy="5" r="2.5" /><circle cx="5" cy="19" r="2.5" /><circle cx="19" cy="19" r="2.5" /><path d="M7 7l3 3M17 7l-3 3M7 17l3-3M17 17l-3-3" /></svg></div><i></i><s></s></div></div>
      <div className="pin pp" style={{ "--d": ".8s", left: "58%", top: "62%" }}><div className="fl" style={{ "--f": "-1.5s", display: "flex", flexDirection: "column", alignItems: "center" }}><div className="b" style={{ width: "54px", height: "54px", background: "#7C3AED" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7" /></svg></div><i></i><s></s></div></div>
      <div className="pin pp" style={{ "--d": ".95s", left: "84%", top: "46%" }}><div className="fl" style={{ "--f": "-2.5s", display: "flex", flexDirection: "column", alignItems: "center" }}><div className="b" style={{ width: "46px", height: "46px", background: "var(--navy)" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 8a4 4 0 1 0 0 8c3 0 7-8 10-8a4 4 0 1 1 0 8c-3 0-7-8-10-8z" /></svg></div><i></i><s></s></div></div>
      </div>
      <div>
      <h2 className="pp" style={{ "--d": ".3s" }}>Web, IA, IoT, sécurité… De quoi avez-vous besoin ?</h2>
      <p className="pp" style={{ "--d": ".45s", color: "var(--mut)", fontSize: "15px", margin: "14px 0 0" }}>Choisissez un service et la taille de votre projet : on vous propose la solution la plus adaptée.</p>
      <form className="search pp" style={{ "--d": ".6s" }} onSubmit={onSearch}>
      <label>Service<select aria-label="Service" name="service"><option>Application web</option><option>Application mobile</option><option>Site web</option><option>IA · Chatbot / agent</option><option>IoT · Drone / robot</option><option>Cybersécurité</option><option>DevOps</option><option>Business Intelligence</option></select></label>
      <label>Projet<select aria-label="Taille du projet" name="size"><option>Startup</option><option>PME</option><option>Grande entreprise</option></select></label>
      <button className="go-btn" type="submit" aria-label="Rechercher"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg></button>
      </form>
      <p role="status" style={{ margin: "12px 4px 0", fontSize: "13px", color: "var(--blue)", minHeight: "20px" }}>{msg}</p>
      </div>
      </div>
      </section>
    </>
  );
}
