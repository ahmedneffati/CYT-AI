export default function Pricing() {
  return (
    <>
      <section className="wrap rv" id="pricing">
      <div className="prc">
      <div className="sh"><span className="badge pp"><i></i>Tarifs transparents</span><h2 className="pp" style={{ "--d": ".1s" }}>Des prix <em>adaptés</em> à votre budget</h2><p className="pp" style={{ "--d": ".2s" }}>Choisissez une formule de départ, on l’adapte ensuite à votre projet.</p></div>
      <div className="tiers" style={{ marginTop: "20px" }}>
      <div className="tier pp" style={{ "--d": ".2s" }}><h3>Site web</h3><div className="pr">[PRIX] <small>DT</small></div><p>Vitrine professionnelle pour votre entreprise.</p><ul><li><span className="ck">✓</span>Design sur mesure</li><li><span className="ck">✓</span>Responsive mobile</li><li><span className="ck">✓</span>SEO de base</li><li><span className="ck">✓</span>Formulaire de contact</li></ul><a className="pill out" href="#contact">Démarrer</a></div>
      <div className="tier hot pp" style={{ "--d": ".35s" }}><span className="pop">Le plus demandé</span><h3>Application web + IA</h3><div className="pr">[PRIX] <small>DT</small></div><p>Plateforme métier avec chatbot ou automatisation IA.</p><ul><li><span className="ck">✓</span>Back-office complet</li><li><span className="ck">✓</span>Chatbot / agent IA</li><li><span className="ck">✓</span>Tableau de bord</li><li><span className="ck">✓</span>Formation incluse</li></ul><a className="pill" style={{ background: "#fff", color: "var(--blue)" }} href="#contact">Lancer mon projet</a></div>
      <div className="tier pp" style={{ "--d": ".5s" }}><h3>Application mobile</h3><div className="pr">[PRIX] <small>DT</small></div><p>MVP iOS et Android prêt pour les stores.</p><ul><li><span className="ck">✓</span>Design UI/UX mobile</li><li><span className="ck">✓</span>Backend inclus</li><li><span className="ck">✓</span>Publication stores</li><li><span className="ck">✓</span>Support [X] mois</li></ul><a className="pill out" href="#contact">Démarrer mon app</a></div>
      </div>
      <p className="swipe" style={{ marginTop: "4px" }}>← Glissez pour comparer →</p>
      <p style={{ fontSize: "13px", color: "var(--mut)", marginTop: "28px" }}>* Prix indicatifs à définir. Devis personnalisé gratuit selon votre projet.</p>
      </div>
      </section>
    </>
  );
}
