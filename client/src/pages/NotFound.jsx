import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';

export default function NotFound() {
  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>
      <Navbar />
      <div className="nf">
        <h1>
          4<span>0</span>4
        </h1>
        <p style={{ color: 'var(--mut)', fontSize: 18, margin: 0 }}>Cette page n’existe pas (ou plus).</p>
        <Link className="pill dark" to="/">
          Retour à l’accueil
        </Link>
      </div>
    </div>
  );
}
