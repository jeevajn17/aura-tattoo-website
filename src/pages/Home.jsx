import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studio, artist } from '../data/studio';
import { tattoos } from '../data/tattoos';
import Art from '../components/Art';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';
import Reviews from '../components/Reviews';
import { media } from '../data/media';

const steps = [['💬','Consultation','We listen to your ideas and understand your vision.'],['✎','Design','Our artists create a custom design based on your preferences.'],['✒','Tattooing','Precision, hygiene and attention to detail.'],['♡','Aftercare','Guidance for proper healing and aftercare.']];

export default function Home() {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('seen')), { threshold: .2 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (<>
    <section id="home" className="hero">
      <h1>Ink your aura</h1>
      <p>{studio.blurb}</p>
      <div className="actions"><Link className="btn" to="/#services">Explore tattoos</Link><Link className="btn ghost" to="/#contact">Book online consultation</Link></div>
      <div className="line"><div className="hang">{[...tattoos, ...tattoos].map((t, i) =>
        <Link key={i} to={`/tattoos/${t.slug}`} tabIndex={i > 7 ? -1 : 0} aria-hidden={i > 7}>
          <div className="card" style={{ animationDelay: `${-(i % 8) * .7}s` }}><i /><Art t={t} hero /><b>{t.name}</b></div></Link>)}</div></div>
    </section>
    <section id="about" className="two">
      <div><h2>Made to mean something</h2>
        <p>AURA Tattoo is a studio in Sattur built on one idea: your tattoo should feel like yours. We talk through the story, draw it, and agree the design with you before any ink.</p>
        <p>Hygiene comes first. Expect a cleaned station, fresh single-use needles and clear aftercare guidance.</p>
        <h3>Opening hours</h3>{studio.hours.map(([d, h]) => <p key={d}>{d}: {h}</p>)}</div>
      <img className="machine" src={media.about} alt="Inside the AURA Tattoo studio" />
    </section>
    <Services />
    <Gallery />
    <section id="process" className="process">
      <h2>From idea to ink</h2>
      <ol>{steps.map(([icon, name, text], i) => <li className="reveal" key={name}><span>{icon}</span><em>0{i + 1}</em><h3>{name}</h3><p>{text}</p></li>)}</ol>
    </section>
    <section id="artist" className="two">
      <img className="portrait" src={artist.photo} alt={artist.name} />
      <div><h2>{artist.name}</h2><p>{artist.role}</p><p>{artist.intro}</p>
        {artist.experience && <p>Experience: {artist.experience}</p>}
        {artist.points.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
    </section>
    <Contact />
    <Reviews />
  </>);
}
