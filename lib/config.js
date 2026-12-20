// Offentlige verdier for Supabase-prosjektet. Disse er ment å ligge i appen (de gir ingen tilgang alene –
// all tilgang styres av Row Level Security i databasen). Fylles inn når prosjektet er laget.
export const SUPABASE_URL = 'https://DITT-PROSJEKT.supabase.co';
export const SUPABASE_KEY = 'DIN-PUBLISHABLE-ANON-KEY';
export const CONFIGURED = !SUPABASE_URL.includes('DITT-PROSJEKT');
