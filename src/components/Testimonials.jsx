import { Quote, Star } from 'lucide-react';
import SectionHead from './SectionHead.jsx';
import { TESTIMONIALS } from '../data.js';

export default function Testimonials() {
  return (
    <section className="section tinted">
      <div className="container">
        <SectionHead center title="What our patients say" />
        <div className="grid">
          {TESTIMONIALS.map((t) => (
            <figure className="card quote" key={t.name}>
              <Quote size={24} className="quote-icon" />
              <div className="stars" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <blockquote>{t.text}</blockquote>
              <figcaption><strong>{t.name}</strong><span>{t.context}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
