import { useEffect, useState } from 'react';
import { studio, wa, tel } from '../data/studio';
import { tattoos } from '../data/tattoos';
import { supabase, sendEnquiry } from '../lib/enquiry';

export default function Contact() {
  const [file, setFile] = useState(null), [preview, setPreview] = useState('');
  const [status, setStatus] = useState(''), [busy, setBusy] = useState(false);
  useEffect(() => { if (!file) return setPreview(''); const u = URL.createObjectURL(file); setPreview(u); return () => URL.revokeObjectURL(u); }, [file]);
  const pick = e => {
    const f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    if (!['image/jpeg','image/png','image/webp'].includes(f.type) || f.size > 5 * 1024 * 1024) return setStatus('Choose a JPG, PNG or WebP image under 5 MB.');
    setStatus(''); setFile(f);
  };
const submit = async e => {
  e.preventDefault();

  const form = e.target;

  if (busy) return;

  if (!supabase) {
    setStatus('Online enquiries are not set up yet. Please message us on WhatsApp.');
    return;
  }

  setBusy(true);

  try {
    const fields = Object.fromEntries(new FormData(form));

    const result = await sendEnquiry(fields, file, setStatus);

    const message = `
Hello AURA Tattoo Studio!

Name: ${fields.name}
Phone: ${fields.phone}
Email: ${fields.email}
Tattoo Style: ${fields.style}
Placement: ${fields.placement}
Size: ${fields.size}

Tattoo Idea:
${fields.idea}

Reference Image: ${result.image_url || 'Not provided'}
`;

    const whatsappUrl = `${wa()}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank');

    form.reset();
    setFile(null);

    setStatus('Enquiry sent! Please send your WhatsApp message.');

  } catch (error) {
    console.error('Enquiry error:', error);
    setStatus('Your enquiry was not sent. Please try again.');

  } finally {
    setBusy(false);
  }
};
  const field = (label, name, props) => <label>{label}<input name={name} required maxLength="100" {...props} /></label>;
  const q = encodeURIComponent(studio.address);
  return (
    <section id="contact">
      <h2>Bring your idea</h2>
      <div className="two">
        <div className="panel"><h3>Contact AURA Tattoo</h3>
          <p><a href={tel}>{studio.phone}</a></p>
          {studio.email && <p><a href={`mailto:${studio.email}`}>{studio.email}</a></p>}
          <p>{studio.address}</p>
          {studio.hours.map(([d, h]) => <p key={d}>{d}: {h}</p>)}
          <a className="btn" href={wa()} target="_blank" rel="noreferrer">Chat on WhatsApp</a></div>
        <form className="panel" onSubmit={submit}>
          {field('Full name', 'name', { autoComplete: 'name' })}
          {field('Phone number', 'phone', { type: 'tel', pattern: '[0-9+ ]{10,15}', autoComplete: 'tel' })}
          {field('Email address', 'email', { type: 'email', autoComplete: 'email' })}
          <label>Tattoo style<select name="style" required defaultValue=""><option value="" disabled>Choose</option>{tattoos.map(t => <option key={t.slug}>{t.name}</option>)}<option>Not sure yet</option></select></label>
          {field('Preferred placement', 'placement')}
          {field('Approximate size', 'size', { placeholder: 'For example, 8 cm' })}
          <label className="full">Tattoo idea<textarea name="idea" rows="4" required maxLength="2000" /></label>
          <label className="full">{file ? 'Replace reference image' : 'Reference image (optional)'}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={pick} /></label>
          {preview && <div className="full"><img className="preview" src={preview} alt="Your reference" /><button type="button" onClick={() => setFile(null)}>Remove image</button></div>}
          <button className="btn full" disabled={busy}>{busy ? 'Sending…' : 'Send enquiry'}</button>
          <p className="full" role="status">{status}</p>
        </form>
      </div>
      <iframe title="Studio location map" loading="lazy" src={`https://www.google.com/maps?q=${q}&output=embed`} />
      <a
  className="btn"
  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(studio.name)}&destination_place_id=${studio.googlePlaceId}`}
  target="_blank"
  rel="noreferrer"
>
  Get directions
</a>
    </section>);
}
