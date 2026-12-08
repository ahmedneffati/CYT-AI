import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../components/Logo.jsx';
import { api } from '../../lib/api.js';
import { useAuth } from '../../context/AuthContext.jsx';

const STATUSES = ['nouveau', 'contacté', 'devis envoyé', 'gagné', 'perdu'];
const STATUS_STYLE = {
  nouveau: ['#EAF1FF', '#1463F3'],
  contacté: ['#FEF3E2', '#B45309'],
  'devis envoyé': ['#F1E8FF', '#7C3AED'],
  gagné: ['#E7F7EE', '#15803D'],
  perdu: ['#F1F2F5', '#6B7385'],
};
const fmt = (d) => new Date(d).toLocaleString('fr-TN', { dateStyle: 'short', timeStyle: 'short' });

function Leads({ onChange }) {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ items: [], total: 0, pages: 1 });
  const [err, setErr] = useState('');

  const load = useCallback(() => {
    const p = new URLSearchParams({ page, ...(q && { q }), ...(status && { status }) });
    api(`/leads?${p}`, { auth: true })
      .then((d) => {
        setData(d);
        setErr('');
      })
      .catch((e) => setErr(e.message));
  }, [q, status, page]);

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  const update = async (id, body) => {
    await api(`/leads/${id}`, { method: 'PATCH', body, auth: true });
    load();
    onChange();
  };
  const remove = async (lead) => {
    if (!window.confirm(`Supprimer définitivement la demande de ${lead.name} ?`)) return;
    await api(`/leads/${lead._id}`, { method: 'DELETE', auth: true });
    load();
    onChange();
  };

  return (
    <>
      <div className="adm-bar">
        <input
          placeholder="Rechercher un nom, un e-mail, un mot…"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
        />
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
        >
          <option value="">Tous les statuts</option>
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      {err && <p style={{ color: '#DC2626' }}>{err}</p>}
      {data.items.length === 0 ? (
        <div className="adm-empty">Aucune demande pour le moment. Elles apparaîtront ici dès qu’un visiteur remplit le formulaire.</div>
      ) : (
        <table className="tbl">
          <thead>
            <tr>
              <th>Date</th>
              <th>Contact</th>
              <th>Service</th>
              <th>Message</th>
              <th>Statut</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((l) => {
              const [bg, fg] = STATUS_STYLE[l.status] || STATUS_STYLE.nouveau;
              return (
                <tr key={l._id}>
                  <td>{fmt(l.createdAt)}</td>
                  <td>
                    <b>{l.name}</b>
                    <small>
                      <a href={`mailto:${l.email}`}>{l.email}</a>
                    </small>
                    {l.phone && <small>{l.phone}</small>}
                  </td>
                  <td>
                    {l.service}
                    {l.demo && <small>Démo : {l.demo}</small>}
                  </td>
                  <td className="msg">{l.message}</td>
                  <td>
                    <span className="st-badge" style={{ background: bg, color: fg, marginBottom: 6 }}>
                      {l.status}
                    </span>
                    <br />
                    <select value={l.status} onChange={(e) => update(l._id, { status: e.target.value })} aria-label="Changer le statut">
                      {STATUSES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button className="btn-del" type="button" onClick={() => remove(l)}>
                      Supprimer
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      <div className="pager">
        <span>
          {data.total} demande{data.total > 1 ? 's' : ''} · page {page}/{data.pages}
        </span>
        <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)}>
          ← Précédent
        </button>
        <button type="button" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>
          Suivant →
        </button>
      </div>
    </>
  );
}

function Subscribers() {
  const [list, setList] = useState(null);
  useEffect(() => {
    api('/newsletter', { auth: true }).then(setList).catch(() => setList([]));
  }, []);
  if (!list) return <p>Chargement…</p>;
  if (!list.length) return <div className="adm-empty">Aucun e-mail laissé pour le moment.</div>;
  return (
    <table className="tbl">
      <thead>
        <tr>
          <th>Date</th>
          <th>E-mail</th>
        </tr>
      </thead>
      <tbody>
        {list.map((s) => (
          <tr key={s._id}>
            <td>{fmt(s.createdAt)}</td>
            <td>
              <a href={`mailto:${s.email}`}>{s.email}</a>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tab, setTab] = useState('leads');
  const [stats, setStats] = useState(null);
  const loadStats = useCallback(() => {
    api('/stats', { auth: true }).then(setStats).catch(() => {});
  }, []);
  useEffect(loadStats, [loadStats]);

  const kpis = stats
    ? [
        [stats.leads, 'Demandes au total'],
        [stats.last30, 'Ces 30 derniers jours'],
        [stats.byStatus['nouveau'] ?? 0, 'À traiter'],
        [stats.byStatus['gagné'] ?? 0, 'Projets gagnés'],
        [stats.subscribers, 'E-mails laissés'],
      ]
    : [];

  return (
    <div className="adm">
      <div className="adm-top">
        <Link to="/">
          <Logo size={34} />
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 14 }}>
          <span style={{ color: 'var(--mut)' }}>{user?.email}</span>
          <button className="pill out" type="button" onClick={logout} style={{ minHeight: 38 }}>
            Déconnexion
          </button>
        </div>
      </div>
      <main className="adm-main">
        <h1 style={{ margin: '0 0 18px', fontSize: 30 }}>Tableau de bord</h1>
        <div className="adm-kpis">
          {kpis.map(([n, l]) => (
            <div key={l} className="kpi">
              <b>{n}</b>
              <span>{l}</span>
            </div>
          ))}
        </div>
        <div className="adm-tabs">
          <button type="button" aria-pressed={tab === 'leads'} onClick={() => setTab('leads')}>
            Demandes de devis
          </button>
          <button type="button" aria-pressed={tab === 'subs'} onClick={() => setTab('subs')}>
            E-mails (FAQ)
          </button>
        </div>
        {tab === 'leads' ? <Leads onChange={loadStats} /> : <Subscribers />}
      </main>
    </div>
  );
}
