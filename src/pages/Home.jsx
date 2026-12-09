import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/Hero.jsx';
import SectionHead from '../components/SectionHead.jsx';
import IconCard from '../components/IconCard.jsx';
import ExpertCard from '../components/ExpertCard.jsx';
import Testimonials from '../components/Testimonials.jsx';
import CTA from '../components/CTA.jsx';
import { STATS, SERVICES, APPROACHES, EXPERTS, FACILITIES } from '../data.js';

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section container intro">
        <div>
          <h2>A clinic built around your recovery</h2>
          <p>Founded in 2014, MotionWell is a physiotherapy and rehabilitation centre in Nashik. We combine one-to-one care, modern equipment and clear progress tracking, so you always know where you stand and what comes next.</p>
          <Link to="/about" className="link-arrow">More about us <ArrowRight size={16} /></Link>
        </div>
        <dl className="stats">
          {STATS.map((s) => (
            <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>
          ))}
        </dl>
      </section>

      <section className="section tinted">
        <div className="container">
          <SectionHead title="Treatments we offer" text="From a sore back to stroke recovery, we have a specialist for it." />
          <div className="grid">
            {SERVICES.map((s) => <IconCard key={s.title} {...s} />)}
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHead title="How we treat" text="Our specialisations use proven techniques, chosen for your condition." />
        <div className="grid grid-4">
          {APPROACHES.map((a) => <IconCard key={a.title} {...a} />)}
        </div>
      </section>

      <section className="section tinted">
        <div className="container">
          <SectionHead title="Meet our experts" text="Experienced physiotherapists who explain every step." />
          <div className="grid">
            {EXPERTS.map((e) => <ExpertCard key={e.name} {...e} />)}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="section container">
        <SectionHead title="Facilities" text="A comfortable, well-equipped space designed for recovery." />
        <div className="grid">
          {FACILITIES.map((f) => <IconCard key={f.title} {...f} />)}
        </div>
      </section>

      <CTA />
    </>
  );
}
