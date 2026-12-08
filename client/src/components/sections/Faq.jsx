import { useState } from 'react';
import { api } from '../../lib/api.js';
import { FAQ } from '../../lib/content.js';

const Arrow = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Faq() {
  const [open, setOpen] = useState(0);
  const [email, setEmail] = useState('');
  const [state, setState] = useState({ busy: false, msg: '', ok: true });

  const subscribe = async (e) => {
    e.preventDefault();
    setState({ busy: true, msg: '', ok: true });
    try {
      const r = await api('/newsletter', { method: 'POST', body: { email } });
      setState({ busy: false, msg: r.message, ok: true });
      setEmail('');
    } catch (err) {
      setState({ busy: false, msg: err.message, ok: false });
    }
  };

  return (
    <section className="wrap rv" id="faq">
      <div className="faq">
        <div>
          <h2>
            Une question ?
            <svg style={{ position: 'absolute', margin: '-22px 0 0 6px' }} width="26" height="22" viewBox="0 0 26 22" fill="none" aria-hidden="true"><defs><linearGradient id="cyt-grad-faq-1" x1="0" y1="0" x2="26" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#FFC20E" /><stop offset=".45" stopColor="#FF7A1A" /><stop offset=".75" stopColor="#E52AC6" /><stop offset="1" stopColor="#6A12E8" /></linearGradient></defs>
              <path d="M4 18 L10 6 M14 20 L22 10" stroke="url(#cyt-grad-faq-1)" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </h2>
          <p style={{ color: 'var(--mut)', fontSize: 15, margin: '14px 0 0' }}>
            Peut-être que la réponse est déjà là. Sinon, laissez votre e-mail et on vous recontacte.
          </p>
          <form className="mail" onSubmit={subscribe}>
            <input type="email" required placeholder="Votre e-mail" aria-label="Votre e-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button className="pill dark" type="submit" disabled={state.busy}>
              {state.busy ? 'Envoi…' : 'Envoyer'}
            </button>
          </form>
          <p role="status" style={{ margin: '10px 6px 0', fontSize: 13, color: state.ok ? 'var(--blue)' : '#DC2626', minHeight: 20 }}>
            {state.msg}
          </p>
        </div>
        <div className="qs">
          {FAQ.map(([q, a], i) => (
            <div key={q} className="qa pp" style={{ '--d': `${0.2 + i * 0.12}s` }} {...(open === i ? { 'open-q': '' } : {})}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                {q}
                <Arrow />
              </button>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
