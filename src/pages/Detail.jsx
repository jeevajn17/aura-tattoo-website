import { Link, Navigate, useParams } from 'react-router-dom';
import { tattoos } from '../data/tattoos';
import { wa, tel } from '../data/studio';
import Art from '../components/Art';

export default function Detail() {
  const { slug } = useParams();
  const i = tattoos.findIndex(t => t.slug === slug);
  if (i < 0) return <Navigate to="/" />;
  const t = tattoos[i];
  return (
    <section className="detail"><Link to="/#services">← All services</Link><h1>{t.name}</h1>
      <div className="cols">
        <div><div className="big"><Art t={t} /></div><p>{t.description}</p>
          <h2>Before your tattoo</h2><p>Sleep well, eat a proper meal and drink water. Avoid alcohol for 24 hours. Tell the artist about allergies, skin conditions, medicines or pregnancy.</p>
          <h2>Aftercare instructions</h2><p>Keep it clean, wash gently with mild soap, pat dry and apply a thin layer of the recommended product. Do not scratch or peel, and avoid swimming and strong sun while healing. Follow your artist's specific instructions, and see a doctor if you notice spreading redness, pus or fever.</p></div>
        <aside><dl>{[['Category', t.name], ['Style', t.name], ['Duration', t.duration], ['Placements', t.placements], ['Size', t.size]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <h3>{t.price || 'Price on consultation'}</h3><p>The final quote depends on size, detail and placement.</p>
          <a className="btn" href={wa(`Hi AURA Tattoo, I am interested in a ${t.name} tattoo.`)} target="_blank" rel="noreferrer">WhatsApp consultation</a>
          <a className="btn ghost" href={tel}>Call now</a><Link className="btn ghost" to="/#contact">Discuss custom design</Link></aside>
      </div>
      <h2>Explore more tattoos</h2>
      <div className="grid">{[1, 2, 3].map(n => tattoos[(i + n) % tattoos.length]).map(r => <Link key={r.slug} to={`/tattoos/${r.slug}`}><Art t={r} /><h3>{r.name}</h3><p>Tattoo style</p></Link>)}</div>
    </section>);
}
