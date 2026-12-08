import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function RequireAdmin({ children }) {
  const { user, checking } = useAuth();
  if (checking) return <p style={{ padding: 40, fontFamily: 'Inter' }}>Chargement…</p>;
  if (!user) return <Navigate to="/admin/login" replace />;
  return children;
}
