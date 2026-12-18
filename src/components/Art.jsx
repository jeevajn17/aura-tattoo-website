export default function Art({ t }) {
  return t.image ? <img className="art" src={t.image} alt={`${t.name} tattoo`} loading="lazy" />
    : <div className="art ph" role="img" aria-label={`${t.name} photo coming soon`}><span>Photos to add</span></div>;
}
