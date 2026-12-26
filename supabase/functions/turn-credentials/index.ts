// Familie Hjem – JWT-beskyttet Edge Function som utsteder kortsiktige TURN-legitimasjoner for WebRTC (G2).
// Verifiserer Supabase JWT + familiemedlemskap i public.members før utstedelse.
// Støtter Cloudflare Calls TURN API og/eller ephemere HMAC-SHA1 TURN-legitimasjon (coturn / metered TURN).
// Lisens på avhengighet: @supabase/supabase-js (MIT).
import { createClient } from 'npm:@supabase/supabase-js@2';
import { createTurnHandler, type Membership } from './core.ts';

const handler = createTurnHandler({
  getEnv: (name) => Deno.env.get(name),

  verifyUser: async (jwt) => {
    const url = Deno.env.get('SUPABASE_URL')!;
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const asUser = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: `Bearer ${jwt}` } },
    });
    const { data, error } = await asUser.auth.getUser(jwt);
    if (error || !data?.user?.id) return null;
    return { id: data.user.id };
  },

  findMembership: async (userId, requestedFamilyId) => {
    const url = Deno.env.get('SUPABASE_URL')!;
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const admin = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    let q = admin
      .from('members')
      .select('id, family_id, role')
      .eq('user_id', userId)
      .order('created_at', { ascending: true });
    if (requestedFamilyId) q = q.eq('family_id', requestedFamilyId);

    const { data, error } = await q.limit(1);
    if (error) throw error;
    if (!data?.length) return null;
    return data[0] as Membership;
  },
});

Deno.serve(handler);
