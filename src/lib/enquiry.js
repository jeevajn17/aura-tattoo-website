import { createClient } from '@supabase/supabase-js';
const { VITE_SUPABASE_URL: url, VITE_SUPABASE_ANON_KEY: key } = import.meta.env;
console.log('Supabase Environment Check:', {
  urlLoaded: Boolean(url),
  keyLoaded: Boolean(key),
});
export const supabase = url && key ? createClient(url, key) : null;

export async function sendEnquiry(fields, file, onStage) {
  let image_path = null;
  if (file) {
    onStage('Uploading image…');
    image_path = `${crypto.randomUUID()}.${file.type.split('/')[1]}`;
    const { error } = await supabase.storage.from('references').upload(image_path, file);
    if (error) throw error;
  }
  onStage('Sending enquiry…');
  const { error } = await supabase.from('enquiries').insert({ ...fields, image_path });
  if (error) throw error;
}
