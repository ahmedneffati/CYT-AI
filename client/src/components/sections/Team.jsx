export default function Team() {
  return (
    <>
      <section className="wrap rv" id="team">
      <div className="team">
      <div>
      <h2 className="pp" style={{ "--d": ".2s" }}>Une équipe d’experts à votre service, sans attendre.<svg style={{ position: "absolute", margin: "-26px 0 0 6px" }} width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true"><path d="M4 20 L12 6 M16 22 L24 12" stroke="#FF6B2C" strokeWidth="2.5" strokeLinecap="round" /></svg></h2>
      <p className="pp" style={{ "--d": ".35s", color: "var(--mut)", fontSize: "15px", margin: "16px 0 28px", maxWidth: "420px" }}>Développeurs, designers UI/UX, experts IA, sécurité et data : parlez directement à la bonne personne.</p>
      <a className="pill dark pp" style={{ "--d": ".5s" }} href="#contact">Parler à un expert</a>
      </div>
      <div className="cloud">
      <svg style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }} viewBox="0 0 560 420" fill="none" aria-hidden="true"><circle cx="280" cy="220" r="150" stroke="#E3EAF5" strokeWidth="2" strokeDasharray="4 8" /><circle cx="280" cy="220" r="90" fill="#EEF3FB" /></svg>
      {/* avatars: generic illustrated faces */}
      <div className="pp" style={{ "--d": ".3s", position: "absolute", left: "50%", top: "50%", margin: "-62px 0 0 -62px" }}><div className="av fl" style={{ position: "relative", width: "124px", height: "124px", "--f": "-1s" }}><svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="46" fill="#DCE8FF" /><circle cx="48" cy="44" r="20" fill="#F3C9A6" /><path d="M27 40 C27 22 69 18 69 40 C64 30 34 30 27 40z" fill="#1F2A44" /><path d="M18 90 C22 70 74 70 78 90z" fill="#1463F3" /><circle cx="41" cy="45" r="2.2" fill="#121826" /><circle cx="55" cy="45" r="2.2" fill="#121826" /><path d="M42 53 q6 5 12 0" stroke="#121826" strokeWidth="2" fill="none" strokeLinecap="round" /></svg></div></div>
      <div className="pp" style={{ "--d": ".45s", position: "absolute", left: "12%", top: "8%" }}><div className="av fl" style={{ position: "relative", width: "70px", height: "70px", "--f": "-2s" }}><svg width="54" height="54" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="46" fill="#FFE4D6" /><circle cx="48" cy="44" r="20" fill="#E8B48F" /><path d="M26 44 C22 16 74 16 70 44 C66 32 30 32 26 44z" fill="#5B3A29" /><path d="M18 90 C22 70 74 70 78 90z" fill="#FF6B2C" /></svg></div></div>
      <div className="pp" style={{ "--d": ".55s", position: "absolute", left: "74%", top: "4%" }}><div className="av fl" style={{ position: "relative", width: "62px", height: "62px", "--f": "-.4s" }}><svg width="48" height="48" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="46" fill="#E7F7EE" /><circle cx="48" cy="44" r="20" fill="#C98E6A" /><path d="M28 38 C30 20 66 20 68 38z" fill="#121826" /><path d="M18 90 C22 70 74 70 78 90z" fill="#16A34A" /></svg></div></div>
      <div className="pp" style={{ "--d": ".65s", position: "absolute", left: "4%", top: "62%" }}><div className="av fl" style={{ position: "relative", width: "66px", height: "66px", "--f": "-3s" }}><svg width="50" height="50" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="46" fill="#F1E8FF" /><circle cx="48" cy="44" r="20" fill="#F3C9A6" /><path d="M24 60 C20 20 76 20 72 60 C68 36 28 36 24 60z" fill="#C2410C" /><path d="M18 90 C22 70 74 70 78 90z" fill="#7C3AED" /></svg></div></div>
      <div className="pp" style={{ "--d": ".75s", position: "absolute", left: "80%", top: "62%" }}><div className="av fl" style={{ position: "relative", width: "74px", height: "74px", "--f": "-2.4s" }}><svg width="56" height="56" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="46" fill="#DCE8FF" /><circle cx="48" cy="44" r="20" fill="#E8B48F" /><path d="M28 40 C28 24 68 24 68 40 C60 34 36 34 28 40z" fill="#8A5A3B" /><rect x="36" y="40" width="10" height="7" rx="3" fill="none" stroke="#121826" strokeWidth="2" /><rect x="50" y="40" width="10" height="7" rx="3" fill="none" stroke="#121826" strokeWidth="2" /><path d="M18 90 C22 70 74 70 78 90z" fill="#0EA5E9" /></svg></div></div>
      <div className="pp" style={{ "--d": ".85s", position: "absolute", left: "42%", top: "84%" }}><div className="av fl" style={{ position: "relative", width: "56px", height: "56px", "--f": "-1.7s" }}><svg width="44" height="44" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="46" fill="#FFE4D6" /><circle cx="48" cy="44" r="20" fill="#C98E6A" /><path d="M27 42 C27 22 69 22 69 42 C62 30 34 30 27 42z" fill="#121826" /><path d="M18 90 C22 70 74 70 78 90z" fill="#121826" /></svg></div></div>
      <div className="bub pp" style={{ "--d": "1s", left: "26%", top: "4%" }}>Déployé !</div>
      <div className="bub pp" style={{ "--d": "1.15s", left: "58%", top: "24%", background: "var(--blue)" }}>Nouveau modèle IA</div>
      <div className="bub pp" style={{ "--d": "1.3s", left: "16%", top: "46%" }}>Bug corrigé</div>
      <div className="bub pp" style={{ "--d": "1.45s", left: "64%", top: "80%", background: "var(--or)" }}>Audit OK</div>
      <div className="soc pp" style={{ "--d": "1.2s", left: "60%", top: "2%" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true"><rect x="3" y="9" width="4" height="12" /><circle cx="5" cy="4.5" r="2.2" /><path d="M10 9h4v2c1-1.6 2.6-2.3 4.3-2.3 2.6 0 3.7 1.7 3.7 4.8V21h-4v-6.6c0-1.5-.5-2.4-1.8-2.4-1.4 0-2.2 1-2.2 2.6V21h-4z" /></svg></div>
      <div className="soc pp" style={{ "--d": "1.35s", left: "2%", top: "40%" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#E1306C" strokeWidth="2.2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /></svg></div>
      <div className="soc pp" style={{ "--d": "1.5s", left: "62%", top: "92%" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v7h4v-7h3l.5-4h-3.5V9c0-.6.4-1 1-1z" /></svg></div>
      </div>
      </div>
      </section>
    </>
  );
}
