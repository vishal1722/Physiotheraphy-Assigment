import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin, Youtube, CheckCircle2 } from 'lucide-react';
import { SITE, SERVICE_OPTIONS } from '../data.js';

const ICONS = { Facebook, Instagram, LinkedIn: Linkedin, YouTube: Youtube };
const today = () => new Date().toISOString().split('T')[0];

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email, like name@example.com.';
  if (!/^(\+91[\s-]?)?[6-9]\d{9}$/.test(v.phone.replace(/\s|-/g, '')) ) e.phone = 'Enter a 10-digit Indian mobile number.';
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters so we can help.';
  if (v.type === 'appointment') {
    if (!v.date) e.date = 'Choose a preferred date.';
    else if (v.date < today()) e.date = 'Choose today or a future date.';
  }
  return e;
}

export default function Contact() {
  const [params] = useSearchParams();
  const [values, setValues] = useState({
    name: '', email: '', phone: '', message: '', service: SERVICE_OPTIONS[0], date: '',
    type: params.get('type') === 'appointment' ? 'appointment' : 'enquiry',
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const change = (e) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (Object.keys(errors).length) setErrors(validate(next));
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) setSent(true);
  };

  const field = (name, label, props = {}) => (
    <div className={`field ${errors[name] ? 'invalid' : ''}`}>
      <label htmlFor={name}>{label}</label>
      {props.as === 'textarea'
        ? <textarea id={name} name={name} rows="4" value={values[name]} onChange={change} aria-invalid={!!errors[name]} />
        : <input id={name} name={name} value={values[name]} onChange={change} aria-invalid={!!errors[name]} {...props} />}
      {errors[name] && <span className="error" role="alert">{errors[name]}</span>}
    </div>
  );

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>Contact us</h1>
          <p className="lead">Send an enquiry or book a visit. We reply within one working day.</p>
        </div>
      </section>

      <section className="section container contact-grid">
        <div className="card form-card">
          {sent ? (
            <div className="success" role="status">
              <CheckCircle2 size={44} />
              <h2>Thank you, {values.name.split(' ')[0]}</h2>
              <p>{values.type === 'appointment' ? 'Your appointment request is in. We will call you to confirm the time.' : 'Your enquiry is in. We will reply within one working day.'}</p>
              <button className="btn btn-primary" onClick={() => { setSent(false); setValues({ ...values, message: '' }); }}>Send another message</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="toggle" role="radiogroup" aria-label="Request type">
                {[['enquiry', 'General enquiry'], ['appointment', 'Book appointment']].map(([val, label]) => (
                  <label key={val} className={values.type === val ? 'on' : ''}>
                    <input type="radio" name="type" value={val} checked={values.type === val} onChange={change} /> {label}
                  </label>
                ))}
              </div>
              {field('name', 'Full name', { autoComplete: 'name' })}
              <div className="row">
                {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
                {field('phone', 'Phone number', { type: 'tel', autoComplete: 'tel', placeholder: '98765 43210' })}
              </div>
              {values.type === 'appointment' && (
                <div className="row">
                  <div className="field">
                    <label htmlFor="service">Service needed</label>
                    <select id="service" name="service" value={values.service} onChange={change}>
                      {SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  {field('date', 'Preferred date', { type: 'date', min: today() })}
                </div>
              )}
              {field('message', values.type === 'appointment' ? 'Tell us about your problem' : 'Your message', { as: 'textarea' })}
              <button className="btn btn-primary" type="submit">{values.type === 'appointment' ? 'Request appointment' : 'Send enquiry'}</button>
            </form>
          )}
        </div>

        <aside className="card info">
          <h2>Visit the centre</h2>
          <p><MapPin size={18} /> {SITE.address}</p>
          <p><Phone size={18} /> <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a></p>
          <p><Mail size={18} /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          <p><Clock size={18} /> <span>{SITE.hours[0]}<br />{SITE.hours[1]}</span></p>
          <h3>Follow us</h3>
          <div className="social dark">
            {Object.entries(SITE.social).map(([name, href]) => {
              const Icon = ICONS[name];
              return <a key={name} href={href} aria-label={name}><Icon size={18} /></a>;
            })}
          </div>
        </aside>
      </section>
    </>
  );
}
