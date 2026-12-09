export default function SectionHead({ title, text, center = false }) {
  return (
    <div className={`section-head ${center ? 'center' : ''}`}>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
