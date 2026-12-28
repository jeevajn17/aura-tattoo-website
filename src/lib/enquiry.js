
import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL?.trim();

// Support both the new Publishable key and the old Anon key
const key =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

console.log('Supabase Environment Check:', {
  urlLoaded: Boolean(url),
  keyLoaded: Boolean(key),
});

export const supabase =
  url && key ? createClient(url, key) : null;

export async function sendEnquiry(fields, file, onStage = () => {}) {
  if (!supabase) {
    throw new Error('Supabase URL or Publishable Key is missing.');
  }

  let image_path = null;

  // Upload reference image if provided
  if (file) {
    onStage('Uploading image…');

    const extension = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    image_path = `${crypto.randomUUID()}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from('references')
      .upload(image_path, file, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      throw uploadError;
    }
  }

  // Save enquiry details
  onStage('Sending enquiry…');

const { error } = await supabase
  .from('enquiries')
  .insert({
    ...fields,
    image_path,
  });

if (error) {
  throw error;
}  

  let image_url = null;

if (image_path) {
  const { data, error: urlError } = await supabase.storage
    .from('references')
    .createSignedUrl(image_path, 60 * 60 * 24 * 7);

  if (urlError) {
    throw urlError;
  }

  image_url = data?.signedUrl || null;
}

return {
  success: true,
  image_url,
};
}
