import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Logo from '../../components/Logo.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

export default function Login() {
  const { user, login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [state, setState] = useState({ busy: false, err: '' });

  if (user) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true, err: '' });
    try {
      await login(email, password);
      nav('/admin');
    } catch (err) {
      setState({ busy: false, err: err.message });
    }
  };

  return (
    <div className="login">
      <form onSubmit={submit}>
        <Logo size={72} tagline animated />
        <h1 style={{ margin: '8px 0 0', fontSize: 26 }}>Espace administrateur</h1>
        <p style={{ margin: 0, color: 'var(--mut)', fontSize: 14 }}>Demandes de devis, inscrits et statistiques.</p>
        <label>
          E-mail
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
        </label>
        <label>
          Mot de passe
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
        </label>
        {state.err && (
          <p role="alert" style={{ margin: 0, color: '#DC2626', fontSize: 14 }}>
            {state.err}
          </p>
        )}
        <button className="pill dark" type="submit" disabled={state.busy} style={{ minHeight: 50 }}>
          {state.busy ? 'Connexion…' : 'Se connecter'}
        </button>
      </form>
    </div>
  );
}
