import { useRef, useState } from 'react';
import { Send, LoaderCircle, CircleCheck, CircleAlert } from 'lucide-react';
import { profile } from '../data/portfolio';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const initial = { name: '', email: '', company: '', message: '', botcheck: '' };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  else if (v.name.trim().length < 2) e.name = 'Name should be at least 2 characters.';
  if (!v.email.trim()) e.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address, e.g. name@company.com.';
  if (!v.message.trim()) e.message = 'Please write a short message.';
  else if (v.message.trim().length < 20) e.message = 'Message should be at least 20 characters.';
  else if (v.message.length > 2000) e.message = 'Message should be under 2000 characters.';
  return e;
}

function Field({ id, label, error, optional, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm font-medium text-white">
        <span>
          {label} {!optional && <span aria-hidden="true" className="text-electric-bright">*</span>}
        </span>
        {optional && <span className="text-xs font-normal text-subtle">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-rose-300">
          <CircleAlert size={14} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const formRef = useRef(null);

  const onChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (touched[e.target.name]) setErrors(validate(next));
  };
  const onBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(values));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errs).length) {
      const first = ['name', 'email', 'message'].find((k) => errs[k]);
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      setStatus({ state: 'error', message: 'Please fix the highlighted fields and try again.' });
      return;
    }
    if (values.botcheck) return; // honeypot filled → silently drop

    const subject = `Portfolio enquiry from ${values.name.trim()}${values.company ? ` (${values.company.trim()})` : ''}`;

    // Without a Web3Forms key, fall back to the visitor's email client.
    if (!WEB3FORMS_KEY) {
      const body = `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}${values.company ? `\n${values.company.trim()}` : ''}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ state: 'success', message: 'Your email app should now open with the message ready to send. If it doesn’t, email me directly at ' + profile.email + '.' });
      return;
    }

    try {
      setStatus({ state: 'loading', message: 'Sending your message…' });
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject,
          from_name: 'Portfolio Website',
          name: values.name.trim(),
          email: values.email.trim(),
          company: values.company.trim(),
          message: values.message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Request failed');
      setValues(initial);
      setTouched({});
      setStatus({ state: 'success', message: 'Thank you — your message has been sent. I’ll reply as soon as possible.' });
    } catch {
      setStatus({ state: 'error', message: `Sorry, something went wrong. Please email me directly at ${profile.email}.` });
    }
  };

  const describedBy = (k) => (errors[k] && touched[k] ? `${k}-error` : undefined);
  const invalid = (k) => Boolean(errors[k] && touched[k]);
  const fieldCls = (k) => `field ${invalid(k) ? '!border-rose-400/70' : ''}`;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={touched.name && errors.name}>
          <input id="name" name="name" type="text" autoComplete="name" required value={values.name} onChange={onChange} onBlur={onBlur}
            aria-invalid={invalid('name')} aria-describedby={describedBy('name')} className={fieldCls('name')} placeholder="Your name" />
        </Field>
        <Field id="email" label="Email address" error={touched.email && errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" required value={values.email} onChange={onChange} onBlur={onBlur}
            aria-invalid={invalid('email')} aria-describedby={describedBy('email')} className={fieldCls('email')} placeholder="name@company.com" />
        </Field>
      </div>
      <Field id="company" label="Company" optional>
        <input id="company" name="company" type="text" autoComplete="organization" value={values.company} onChange={onChange}
          className="field" placeholder="Company or recruitment agency" />
      </Field>
      <Field id="message" label="Message" error={touched.message && errors.message}>
        <textarea id="message" name="message" rows={5} required value={values.message} onChange={onChange} onBlur={onBlur}
          aria-invalid={invalid('message')} aria-describedby={describedBy('message')} className={`${fieldCls('message')} resize-y`}
          placeholder="Tell me about the role or project…" />
      </Field>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="botcheck">Leave this field empty</label>
        <input id="botcheck" name="botcheck" type="text" tabIndex={-1} autoComplete="off" value={values.botcheck} onChange={onChange} />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status.state === 'loading'} className="btn-primary disabled:cursor-wait disabled:opacity-70">
          {status.state === 'loading' ? (
            <LoaderCircle size={16} aria-hidden="true" className="animate-spin" />
          ) : (
            <Send size={16} aria-hidden="true" />
          )}
          {status.state === 'loading' ? 'Sending…' : 'Send Message'}
        </button>
        <p className="text-xs text-subtle">Fields marked <span className="text-electric-bright">*</span> are required.</p>
      </div>

      <div role="status" aria-live="polite" className="min-h-0">
        {status.message && status.state !== 'loading' && (
          <p
            className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${
              status.state === 'success'
                ? 'border-success/30 bg-success/10 text-emerald-200'
                : 'border-rose-400/30 bg-rose-500/10 text-rose-200'
            }`}
          >
            {status.state === 'success' ? (
              <CircleCheck size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
            ) : (
              <CircleAlert size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
            )}
            {status.message}
          </p>
        )}
      </div>
    </form>
  );
}
