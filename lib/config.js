// Offentlige verdier for Supabase-prosjektet. De er ment å ligge i appen (de gir ingen tilgang alene –
// all tilgang styres av Row Level Security i databasen).
export const SUPABASE_URL = 'https://bmldxyvrnuyvcpzphruz.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_kgHR0Fiq38KhLXf-ofukDg_RdZX1BHA';
export const CONFIGURED = !SUPABASE_URL.includes('DITT-PROSJEKT');

// Nettversjonen for gamle iPader, Android og PC (samme familie og samme database)
export const WEB_URL = 'https://ilievskism.github.io/hjemmemonitor-/familie/';
