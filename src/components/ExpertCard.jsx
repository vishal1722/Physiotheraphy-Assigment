export default function ExpertCard({ name, role, quals, initials, tone }) {
  return (
    <article className="card expert">
      <div className="avatar" style={{ background: tone }} aria-hidden="true">{initials}</div>
      <h3>{name}</h3>
      <p className="role">{role}</p>
      <p>{quals}</p>
    </article>
  );
}
