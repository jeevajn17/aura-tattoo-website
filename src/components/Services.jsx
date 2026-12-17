import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { tattoos } from '../data/tattoos';
import Art from './Art';

export default function Services() {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState('');
  const go = useNavigate();
  const click = slug => {
    if (matchMedia('(hover: none)').matches && open !== slug) setOpen(slug);
    else go(`/tattoos/${slug}`);
  };
  return (
    <section id="services" className="services">
      <img className="smoke" src="/images/machine.jpg" alt="" />
      <h2>Our services</h2>
      <div className="filters">{['All', ...tattoos.map(t => t.name)].map(n =>
        <button key={n} aria-pressed={filter === n} onClick={() => { setFilter(n); setOpen(''); }}>{n}</button>)}</div>
      <div className="strips">{tattoos.filter(t => filter === 'All' || t.name === filter).map(t =>
        <article key={t.slug} className={open === t.slug || filter !== 'All' ? 'on' : ''} onClick={() => click(t.slug)}>
          <Art t={t} />
          <div className="info"><h3>{t.name}</h3><p>{t.description}</p>
            <Link className="btn" to={`/tattoos/${t.slug}`} onClick={e => e.stopPropagation()}>View details</Link></div>
        </article>)}</div>
    </section>);
}
