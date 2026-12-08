import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../../lib/api.js';
import { CONTACT, SERVICE_OPTIONS } from '../../lib/content.js';

const EMPTY = { name: '', email: '', dial: '+216', phone: '', service: '', message: '', website: '' };

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'Indiquez votre nom';
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = 'E-mail invalide';
  if (!f.service) e.service = 'Choisissez un service';
  if (f.message.trim().length < 10) e.message = 'Décrivez votre projet (10 caractères minimum)';
  return e;
}

export default function Contact() {
  const [params] = useSearchParams();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ busy: false, msg: '', ok: true });

  // Pré-remplit le service ("En savoir plus") ou la démo ("Je veux ce site").
  useEffect(() => {
    const service = params.get('service');
    const demo = params.get('demo');
    setForm((f) => ({
      ...f,
      service: service && SERVICE_OPTIONS.includes(service) ? service : f.service,
      message: demo && !f.message ? `Bonjour, je souhaite un site comme la démo « ${demo} ». ` : f.message,
    }));
  }, [params]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus({ busy: false, msg: 'Merci de remplir les champs obligatoires (*).', ok: false });
      return;
    }
    setStatus({ busy: true, msg: '', ok: true });
    try {
      const r = await api('/leads', {
        method: 'POST',
        body: {
          name: form.name,
          email: form.email,
          phone: form.phone ? `${form.dial} ${form.phone}` : '',
          service: form.service,
          message: form.message,
          demo: params.get('demo') || undefined,
          website: form.website,
        },
      });
      setStatus({ busy: false, msg: r.message, ok: true });
      setForm(EMPTY);
    } catch (err) {
      const fieldErrs = Object.fromEntries((err.details || []).map((d) => [d.field, d.message]));
      setErrors(fieldErrs);
      setStatus({ busy: false, msg: err.message, ok: false });
    }
  };

  const err = (k) => errors[k] && <span className="field-err">{errors[k]}</span>;

  return (
    <section className="ct rv" id="contact">
      <div className="wrap cg">
        <div>
          <span className="badge pp">
            <i></i>Contact
          </span>
          <h2 className="pp" style={{ '--d': '.1s' }}>
            Parlons de <em>votre projet</em>
          </h2>
          <p className="pp" style={{ '--d': '.2s', color: 'var(--mut)', fontSize: 17, margin: '16px 0 0' }}>
            Une idée, un besoin, une question ? Décrivez-nous votre projet : la première consultation est gratuite.
          </p>
          <div className="ci">
            <div className="pp" style={{ '--d': '.3s' }}>
              <span className="i">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--violet)" aria-hidden="true">
                  <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
                </svg>
              </span>
              <div>
                <small>Téléphone / WhatsApp</small>
                <b>{CONTACT.phone}</b>
              </div>
            </div>
            <div className="pp" style={{ '--d': '.38s' }}>
              <span className="i">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--violet)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
              </span>
              <div>
                <small>E-mail</small>
                <b>{CONTACT.email}</b>
              </div>
            </div>
            <div className="pp" style={{ '--d': '.46s' }}>
              <span className="i">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--violet)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </span>
              <div>
                <small>Localisation</small>
                <b>{CONTACT.city}</b>
              </div>
            </div>
          </div>
          <span className="ok pp" style={{ '--d': '.55s' }}>
            <i></i>Réponse sous {CONTACT.responseTime} en jours ouvrés
          </span>
        </div>

        <form className="fm pp" style={{ '--d': '.25s' }} onSubmit={submit} noValidate>
          <label>
            <span>
              Nom complet <span className="req">*</span>
            </span>
            <input className={errors.name ? 'bad' : ''} value={form.name} onChange={set('name')} autoComplete="name" />
            {err('name')}
          </label>
          <label>
            <span>
              E-mail <span className="req">*</span>
            </span>
            <input className={errors.email ? 'bad' : ''} type="email" value={form.email} onChange={set('email')} autoComplete="email" />
            {err('email')}
          </label>
          <label>
            Téléphone
            <span className="ph">
              <select aria-label="Indicatif" value={form.dial} onChange={set('dial')}>
                <option value="+216">TN +216</option>
                <option value="+33">FR +33</option>
                <option value="+213">DZ +213</option>
                <option value="+212">MA +212</option>
                <option value="+32">BE +32</option>
                <option value="+1">CA +1</option>
              </select>
              <input type="tel" aria-label="Numéro" value={form.phone} onChange={set('phone')} autoComplete="tel-national" />
            </span>
          </label>
          <label>
            <span>
              Service <span className="req">*</span>
            </span>
            <select className={errors.service ? 'bad' : ''} value={form.service} onChange={set('service')}>
              <option value="">Choisir un service</option>
              {SERVICE_OPTIONS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            {err('service')}
          </label>
          <label className="w">
            <span>
              Décrivez votre projet <span className="req">*</span>
            </span>
            <textarea className={errors.message ? 'bad' : ''} value={form.message} onChange={set('message')} placeholder="Dites-nous en quelques mots ce que vous souhaitez réaliser…" />
            {err('message')}
          </label>
          {/* Champ piège anti-robots : invisible pour les humains */}
          <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={set('website')} />
          <button type="submit" disabled={status.busy}>
            {status.busy ? 'Envoi en cours…' : 'Envoyer ma demande'}
          </button>
          <p className="w" role="status" style={{ gridColumn: '1/-1', margin: 0, fontSize: 14, minHeight: 20, color: status.ok ? '#15803D' : '#DC2626' }}>
            {status.msg}
          </p>
        </form>
      </div>
    </section>
  );
}
