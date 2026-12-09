import { Link } from 'react-router-dom';
import { CalendarCheck, Phone } from 'lucide-react';
import { SITE } from '../data.js';

export default function CTA({ title = 'Ready to move without pain?', text = 'Book a 45-minute assessment and leave with a clear recovery plan.' }) {
  return (
    <section className="container">
      <div className="cta">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <Link to="/contact?type=appointment" className="btn btn-accent"><CalendarCheck size={18} /> Book appointment</Link>
          <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="btn btn-outline-light"><Phone size={18} /> {SITE.phone}</a>
        </div>
      </div>
    </section>
  );
}
