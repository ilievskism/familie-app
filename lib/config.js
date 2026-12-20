// Offentlige verdier for Supabase-prosjektet. De er ment å ligge i appen (de gir ingen tilgang alene –
// all tilgang styres av Row Level Security i databasen).
export const SUPABASE_URL = 'https://bmldxyvrnuyvcpzphruz.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_kgHR0Fiq38KhLXf-ofukDg_RdZX1BHA';
export const CONFIGURED = !SUPABASE_URL.includes('DITT-PROSJEKT');
