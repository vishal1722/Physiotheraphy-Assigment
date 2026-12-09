import SectionHead from '../components/SectionHead.jsx';
import IconCard from '../components/IconCard.jsx';
import ExpertCard from '../components/ExpertCard.jsx';
import CTA from '../components/CTA.jsx';
import { Target, Eye } from 'lucide-react';
import { STATS, SERVICES, PHASES, EXPERTS, WHY, FACILITIES } from '../data.js';

export default function About() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>About MotionWell</h1>
          <p className="lead">A specialist physiotherapy centre where every plan is built around one person: you.</p>
        </div>
      </section>

      <section className="section container intro">
        <div>
          <h2>Our story</h2>
          <p>Dr. Meera Kulkarni opened MotionWell in 2014 after seeing patients repeat the same exercises without knowing why. We wanted care that explains, measures and adapts.</p>
          <p>Today six clinicians treat orthopaedic, sports, neurological, paediatric and older-adult patients, with the same promise: a clear diagnosis, a written plan and honest progress updates.</p>
        </div>
        <dl className="stats">
          {STATS.map((s) => <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>)}
        </dl>
      </section>

      <section className="section tinted">
        <div className="container grid grid-2">
          <IconCard icon={Target} title="Our mission" text="To restore movement and confidence through ethical, evidence-based physiotherapy that is accessible to everyone in our community." />
          <IconCard icon={Eye} title="Our vision" text="A community where nobody lives with avoidable pain or lost independence, because expert rehabilitation is the first step, not the last resort." />
        </div>
      </section>

      <section className="section container">
        <SectionHead title="Services and specialisations" text="Tap a service to see what it includes." />
        <div className="accordion">
          {SERVICES.map((s) => (
            <details key={s.title}>
              <summary><s.icon size={20} /> {s.title}</summary>
              <p>{s.detail}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section tinted">
        <div className="container">
          <SectionHead title="How rehabilitation works here" text="Every patient moves through four stages, reviewed at each visit." />
          <ol className="phases">
            {PHASES.map((p) => (
              <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section container">
        <SectionHead title="Our physiotherapists" text="Qualifications and areas of focus." />
        <div className="grid">
          {EXPERTS.map((e) => <ExpertCard key={e.name} {...e} />)}
        </div>
      </section>

      <section className="section tinted">
        <div className="container">
          <SectionHead center title="Why patients choose MotionWell" />
          <div className="grid grid-4">
            {WHY.map((w) => <IconCard key={w.title} {...w} />)}
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHead title="Facilities and patient care" text="Comfort, privacy and hygiene are part of the treatment." />
        <div className="grid">
          {FACILITIES.map((f) => <IconCard key={f.title} {...f} />)}
        </div>
      </section>

      <CTA title="Have a question before you book?" text="Call us or send an enquiry. We reply within one working day." />
    </>
  );
}
