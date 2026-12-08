import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <>
      <footer id="footer">
      <div className="wrap">
      <div className="fg rv">
      <div><Logo size={70} onDark tagline /><span style={{ marginTop: "14px", maxWidth: "260px" }}>Technologie, IA et innovation au service de votre entreprise.</span></div>
      <div><h4>Société</h4><a href="/#about">À propos</a><a href="/#team">Équipe</a><a href="/#top">Carrières</a><a href="/#top">Blog</a></div>
      <div><h4>Services</h4><a href="/#services">Web &amp; mobile</a><a href="/#services">IA &amp; agents</a><a href="/#services">IoT &amp; robotique</a><a href="/#services">Cybersécurité</a></div>
      <div><h4>Support</h4><a href="/#faq">FAQ</a><a href="/#contact">Centre d’aide</a><a href="/#contact">Mentions légales</a></div>
      <div><h4>Contact</h4><span>[EMAIL]</span><span>[TÉLÉPHONE]</span><span>Tunis, Tunisie</span>
      <div className="socials"><a href="/#contact" aria-label="LinkedIn"><svg width="15" height="15" viewBox="0 0 24 24" fill="var(--violet)" aria-hidden="true"><rect x="3" y="9" width="4" height="12" /><circle cx="5" cy="4.5" r="2.2" /><path d="M10 9h4v2c1-1.6 2.6-2.3 4.3-2.3 2.6 0 3.7 1.7 3.7 4.8V21h-4v-6.6c0-1.5-.5-2.4-1.8-2.4-1.4 0-2.2 1-2.2 2.6V21h-4z" /></svg></a><a href="/#contact" aria-label="Facebook"><svg width="15" height="15" viewBox="0 0 24 24" fill="var(--violet)" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v7h4v-7h3l.5-4h-3.5V9c0-.6.4-1 1-1z" /></svg></a><a href="/#contact" aria-label="Instagram"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--violet)" strokeWidth="2.4" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /></svg></a></div>
      </div>
      </div>
      <div className="copy">© {new Date().getFullYear()} CYT AI. Tous droits réservés.</div>
      </div>
      </footer>
    </>
  );
}
