import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { studio, wa, tel } from '../data/studio';
import { tattoos } from '../data/tattoos';

const nav = [['Home','home'],['About','about'],['Our Services','services'],['Gallery','gallery'],['Our Process','process'],['Contact','contact']];
const links = () => nav.map(([n, id]) => <Link key={id} to={`/#${id}`}>{n}</Link>);
const WaIcon = () => <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 21l1.7-4.6A9 9 0 1 1 8 19.5z"/><path d="M8.5 8c0 4 3.5 7.500 7 7.500l1-1.500-2.500-1.200-1 1c-1.500-.5-2.500-1.600-3-3l1-1L10 7.500z"/></svg>;

export default function Layout({ children }) {
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem('theme') || 'dark'; } catch { return 'dark'; } });
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => { document.documentElement.dataset.theme = theme; try { localStorage.setItem('theme', theme); } catch {} }, [theme]);
  useEffect(() => {
    setOpen(false);
    const el = hash && document.getElementById(hash.slice(1));
    el ? el.scrollIntoView() : window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (<>
    <header>
      <Link to="/#home"><img className="logo" src="/logo.jpg" alt="AURA Tattoo home" /></Link>
      <nav className={open ? 'open' : ''}>{links()}<a className="mobile" href={tel}>Call {studio.phone}</a><Link className="mobile btn" to="/#contact">Book consultation</Link></nav>
      <div className="tools">
        <a className="desk" href={tel}>{studio.phone}</a>
        <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle dark or light theme">{theme === 'dark' ? '☀' : '☾'}</button>
        <Link className="desk btn" to="/#contact">Book consultation</Link>
        <button className="burger" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
      </div>
    </header>
    <main>{children}</main>
    <footer>
      <div><img className="logo big" src="/logo.jpg" alt="AURA Tattoo" /><p>{studio.blurb}</p></div>
      <div><h3>Quick links</h3>{links()}</div>
      <div><h3>Our services</h3>{tattoos.map(t => <Link key={t.slug} to={`/tattoos/${t.slug}`}>{t.name}</Link>)}</div>
      <div><h3>Follow us</h3><a href={studio.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={wa()} target="_blank" rel="noreferrer">WhatsApp</a>
        {studio.facebook && <a href={studio.facebook}>Facebook</a>}<a href={tel}>{studio.phone}</a><p>{studio.address}</p></div>
      <small>© {new Date().getFullYear()} {studio.name}</small>
    </footer>
    <a className="float" href={wa()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><WaIcon /></a>
  </>);
}
