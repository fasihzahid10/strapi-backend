/**
 * supabase-sync router
 */

export default {
  routes: [
    {
      method: 'POST',
      path: '/supabase-sync',
      handler: 'supabase-sync.handle',
      config: {
        auth: false, // so Supabase can call without login
      },
    },
  ],
};

