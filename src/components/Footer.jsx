import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { NAV, SITE } from '../data.js';

const ICONS = { Facebook, Instagram, LinkedIn: Linkedin, YouTube: Youtube };

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="brand">{SITE.name}</p>
          <p className="muted-light">Physiotherapy and rehabilitation that gets you moving again.</p>
          <div className="social">
            {Object.entries(SITE.social).map(([name, href]) => {
              const Icon = ICONS[name];
              return <a key={name} href={href} aria-label={name}><Icon size={18} /></a>;
            })}
          </div>
        </div>
        <div>
          <h4>Pages</h4>
          {NAV.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
        </div>
        <div className="contact-list">
          <h4>Contact</h4>
          <p><MapPin size={16} /> {SITE.address}</p>
          <p><Phone size={16} /> <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a></p>
          <p><Mail size={16} /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          <p><Clock size={16} /> {SITE.hours[0]}</p>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} {SITE.fullName}</p>
    </footer>
  );
}
