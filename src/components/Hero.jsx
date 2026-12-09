import { Link } from 'react-router-dom';
import { CalendarCheck, ArrowRight } from 'lucide-react';

// Range-of-motion gauge: the arc and knob sweep to 165° (the full recovery target).
function MotionGauge() {
  return (
    <svg className="gauge" viewBox="0 0 300 190" role="img" aria-label="Shoulder range of motion improving to 165 degrees">
      <path d="M30 150 A120 120 0 0 1 270 150" className="gauge-track" />
      <path d="M30 150 A120 120 0 0 1 270 150" className="gauge-fill" />
      <g className="gauge-knob"><circle cx="30" cy="150" r="11" /></g>
      <text x="150" y="132" textAnchor="middle" className="gauge-value">165°</text>
      <text x="150" y="160" textAnchor="middle" className="gauge-label">shoulder lift, week 6</text>
      <text x="30" y="180" textAnchor="middle" className="gauge-tick">0°</text>
      <text x="270" y="180" textAnchor="middle" className="gauge-tick">180°</text>
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div>
          <h1>Move freely again. Recovery guided by specialists.</h1>
          <p className="lead">MotionWell treats pain, injury and movement problems with hands-on physiotherapy and measured rehabilitation plans, so you can get back to work, sport and family life.</p>
          <div className="hero-actions">
            <Link to="/contact?type=appointment" className="btn btn-primary"><CalendarCheck size={18} /> Book appointment</Link>
            <Link to="/about" className="btn btn-ghost">Our approach <ArrowRight size={18} /></Link>
          </div>
        </div>
        <div className="hero-card"><MotionGauge /></div>
      </div>
    </section>
  );
}
