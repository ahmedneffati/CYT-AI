export default function About() {
  return (
    <>
      <section className="wrap rv" id="about">
      <div className="about">
      <div className="aill pp" style={{ "--d": ".1s" }}>
      <div className="lap"><div style={{ display: "flex", gap: "5px", marginBottom: "12px" }}><i style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--amber)" }}></i><i style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F6C343" }}></i><i style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#16A34A" }}></i></div><div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "12px", alignItems: "center" }}><div><div style={{ fontFamily: "Outfit", fontSize: "19px", fontWeight: "700", lineHeight: "1.15" }}>Votre projet<br /><span style={{ color: "var(--blue)" }}>intelligent.</span></div><div style={{ height: "5px", width: "80%", borderRadius: "3px", background: "#E6ECF5", margin: "10px 0 5px" }}></div><div style={{ height: "5px", width: "60%", borderRadius: "3px", background: "#E6ECF5" }}></div><div style={{ display: "flex", gap: "6px", marginTop: "12px" }}><span style={{ width: "52px", height: "16px", borderRadius: "5px", background: "var(--blue)" }}></span><span style={{ width: "40px", height: "16px", borderRadius: "5px", border: "1.5px solid #CBD5E1" }}></span></div></div><div style={{ height: "90px", borderRadius: "10px", background: "var(--violet-soft)", display: "flex", alignItems: "flex-end", gap: "5px", padding: "10px" }}><span style={{ flex: "1", height: "40%", borderRadius: "3px", background: "#B79AF6" }}></span><span style={{ flex: "1", height: "70%", borderRadius: "3px", background: "var(--blue)" }}></span><span style={{ flex: "1", height: "55%", borderRadius: "3px", background: "#B79AF6" }}></span><span style={{ flex: "1", height: "90%", borderRadius: "3px", background: "var(--or)" }}></span></div></div></div>
      <div className="mph"><span style={{ height: "46px", borderRadius: "8px", background: "var(--blue)" }}></span><span style={{ height: "5px", borderRadius: "3px", background: "#E6ECF5" }}></span><span style={{ height: "5px", width: "70%", borderRadius: "3px", background: "#E6ECF5" }}></span><span style={{ height: "30px", borderRadius: "8px", background: "var(--amber-soft)" }}></span><span style={{ marginTop: "auto", height: "16px", borderRadius: "6px", background: "var(--ink)" }}></span></div>
      <div className="tagc fl" style={{ right: "6%", top: "26px" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--violet)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg><span>Tunis<br /><small style={{ fontWeight: "400", color: "var(--mut)" }}>Tunisie</small></span></div>
      <div className="tagc fl" style={{ "--f": "-2s", left: "6%", bottom: "72px", background: "var(--blue)", color: "#fff" }}><b style={{ fontFamily: "Outfit", fontSize: "22px" }}>8</b><span style={{ fontWeight: "400", fontSize: "11px", lineHeight: "1.2" }}>domaines<br />d’expertise</span></div>
      <div className="ptags"><span>Web</span><span>Mobile</span><span>IA</span><span>IoT</span><span>Cyber</span><span>DevOps</span><span>BI</span></div>
      </div>
      <div>
      <span className="badge pp" style={{ "--d": ".15s" }}><i></i>Qui sommes-nous</span>
      <h2 className="pp" style={{ "--d": ".25s" }}>CYT AI, votre partenaire <em>tech &amp; IA</em></h2>
      <p className="pp" style={{ "--d": ".35s" }}>CYT AI accompagne les entreprises, startups et institutions dans leur transformation digitale : on conçoit des applications, des sites et des solutions intelligentes qui font gagner du temps et attirent des clients.</p>
      <p className="pp" style={{ "--d": ".45s" }}>Développement web et mobile, intelligence artificielle, objets connectés, cybersécurité, DevOps et data : toutes les compétences d’un projet numérique réunies dans une seule équipe.</p>
      <div className="hl">
      <div className="pp" style={{ "--d": ".5s" }}><span className="ck"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--violet)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg></span>Un interlocuteur unique, de l’idée au lancement</div>
      <div className="pp" style={{ "--d": ".58s" }}><span className="ck"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--violet)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg></span>Devis gratuit et personnalisé</div>
      <div className="pp" style={{ "--d": ".66s" }}><span className="ck"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--violet)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg></span>Design UI/UX validé avant le code</div>
      <div className="pp" style={{ "--d": ".74s" }}><span className="ck"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--violet)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg></span>Suivi et maintenance après la mise en ligne</div>
      </div>
      </div>
      </div>
      </section>
    </>
  );
}
