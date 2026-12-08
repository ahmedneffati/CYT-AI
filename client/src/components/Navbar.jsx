import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';

const LINKS = [
  { to: '/#services', label: 'Services' },
  { to: '/#about', label: 'À propos' },
  { to: '/#pricing', label: 'Tarifs' },
  { to: '/#faq', label: 'FAQ' },
  { to: '/#contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className={`navbar${stuck ? ' stuck' : ''}${open ? ' open' : ''}`}>
      <div className="wrap">
        <nav className="fu">
          <Link className="logo" to="/" aria-label="CYT AI, accueil">
            <Logo size={40} animated />
          </Link>
          <div className="links">
            <Link className={pathname === '/' ? 'on' : ''} to="/" onClick={() => setOpen(false)}>
              Accueil
            </Link>
            <Link to="/#services" onClick={() => setOpen(false)}>
              Services
            </Link>
            <NavLink className="dpill" to="/demos" onClick={() => setOpen(false)}>
              <i>
                <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M2 1l7 4-7 4z" fill="#fff" />
                </svg>
              </i>
              Démos
            </NavLink>
            {LINKS.slice(1).map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
          </div>
          <button className="burger" type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
          <Link className="pill dark cta-top" to="/#contact">
            Devis gratuit
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 8 }} aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </nav>
      </div>
    </div>
  );
}
