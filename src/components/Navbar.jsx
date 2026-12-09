import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';
import { NAV, SITE } from '../data.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={close}>
          <Logo />
          {SITE.name}
        </Link>
        <button className="nav-toggle" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end onClick={close}>{item.label}</NavLink>
          ))}
          <Link to="/contact?type=appointment" className="btn btn-primary" onClick={close}>Book appointment</Link>
        </nav>
      </div>
    </header>
  );
}
