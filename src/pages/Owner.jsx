import { useEffect, useState } from 'react';
import { supabase } from '../lib/enquiry';

export default function Owner() {
  const [session, setSession] = useState(null), [ready, setReady] = useState(false), [owner, setOwner] = useState(false);
  const [rows, setRows] = useState([]), [msg, setMsg] = useState('');
  useEffect(() => { document.title = 'Owner | AURA Tattoo'; const m = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' }); document.head.append(m); return () => m.remove(); }, []);
  useEffect(() => {
    if (!supabase) return setReady(true);
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);
  const load = async () => {
    const { data: o } = await supabase.from('owners').select('user_id').maybeSingle();
    setOwner(Boolean(o));
    if (!o) return;
    const { data, error } = await supabase.from('reviews').select('*').order('created_at', { ascending: false });
    error ? setMsg('Could not load reviews.') : setRows(data);
  };
  useEffect(() => { session ? load() : (setOwner(false), setRows([])); }, [session]);
  const login = async e => {
    e.preventDefault(); const f = new FormData(e.target); setMsg('');
    const { error } = await supabase.auth.signInWithPassword({ email: f.get('email'), password: f.get('password') });
    if (error) setMsg('Sign-in failed. Check your email and password.');
  };
  const toggle = async r => { const { error } = await supabase.from('reviews').update({ hidden: !r.hidden }).eq('id', r.id); error ? setMsg('Update failed.') : load(); };
  const del = async r => { if (!window.confirm(`Delete the review by ${r.name}? This cannot be undone.`)) return; const { error } = await supabase.from('reviews').delete().eq('id', r.id); error ? setMsg('Delete failed.') : load(); };
  if (!ready) return <section><p>Loading…</p></section>;
  if (!supabase) return <section><h1>Owner</h1><p>Supabase is not configured, so owner sign-in is unavailable.</p></section>;
  if (!session) return <section><h1>Owner</h1><form className="panel" onSubmit={login}><label>Email<input name="email" type="email" required autoComplete="username" /></label><label>Password<input name="password" type="password" required autoComplete="current-password" /></label><button className="btn">Sign in</button><p role="status">{msg}</p></form></section>;
  if (!owner) return <section><h1>Owner</h1><p>This account is not authorised to manage reviews.</p><button onClick={() => supabase.auth.signOut()}>Sign out</button></section>;
  return (
    <section><h1>Reviews</h1><button onClick={() => supabase.auth.signOut()}>Sign out</button><p role="status">{msg}</p>
      {rows.length === 0 && <p>No reviews yet.</p>}
      <div className="owner-list">{rows.map(r => <article className="panel" key={r.id}>
        <strong>{r.name}</strong> · {'★'.repeat(r.rating)} · {new Date(r.created_at).toLocaleDateString('en-IN')} · {r.hidden ? 'Hidden' : 'Visible'}
        <p>{r.body}</p>
        <button onClick={() => toggle(r)}>{r.hidden ? 'Show' : 'Hide'}</button> <button onClick={() => del(r)}>Delete</button></article>)}</div>
    </section>);
}
