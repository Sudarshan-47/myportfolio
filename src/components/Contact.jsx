import { useState } from 'react';
import { LuArrowUpRight } from 'react-icons/lu';
import { profile } from '../data/portfolio.js';
import { whatsappUrl, validate } from '../data/whatsapp.js';

const empty = { name: '', email: '', message: '' };

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});

  const submit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return e.currentTarget.elements[first].focus();
    window.open(whatsappUrl(values), '_blank', 'noopener,noreferrer');
  };

  const field = (name, label, required, props = {}) => {
    const Tag = name === 'message' ? 'textarea' : 'input';
    return (
      <div className="field">
        <label htmlFor={name}>{label} <span className="label">{required ? 'Required' : 'Optional'}</span></label>
        <Tag id={name} name={name} value={values[name]} required={required} aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          onChange={(e) => setValues({ ...values, [name]: e.target.value })} {...props} />
        {errors[name] && <p id={`${name}-error`} className="error" role="alert">{errors[name]}</p>}
      </div>
    );
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="reveal">
        <h2 id="contact-title">Have an idea? <em>Let’s talk.</em></h2>
        <p className="muted">I’m always interested in discussing interesting ideas, technology, projects, and opportunities.</p>
        <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
      </div>
      <form onSubmit={submit} noValidate className="reveal">
        {field('name', 'Name', true, { autoComplete: 'name', maxLength: 80 })}
        {field('email', 'Email', false, { type: 'email', autoComplete: 'email', maxLength: 120 })}
        {field('message', 'Message', true, { rows: 5, maxLength: 1000 })}
        <button type="submit" className="btn primary">Send Message on WhatsApp <LuArrowUpRight aria-hidden="true" /></button>
        <p className="label">Your message will open directly in WhatsApp.</p>
      </form>
    </section>
  );
}
