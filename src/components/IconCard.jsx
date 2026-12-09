export default function IconCard({ icon: Icon, title, text, children }) {
  return (
    <article className="card">
      <span className="icon-badge"><Icon size={22} /></span>
      <h3>{title}</h3>
      <p>{text}</p>
      {children}
    </article>
  );
}
