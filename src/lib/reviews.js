import { supabase } from './enquiry';

export const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;
export const reviewsReady = Boolean(supabase && siteKey);

export async function loadReviews() {
  if (!supabase) return [];
  const { data, error } = await supabase.from('reviews').select('id,name,rating,body,created_at').eq('hidden', false).order('created_at', { ascending: false }).limit(30);
  if (error) throw error;
  return data;
}

export async function sendReview(payload) {
  const { data, error } = await supabase.functions.invoke('submit-review', { body: payload });
  if (error) {
    let msg = 'Your review was not sent. Please try again.';
    try { msg = (await error.context.json()).error || msg; } catch {}
    throw new Error(msg);
  }
  return data;
}
