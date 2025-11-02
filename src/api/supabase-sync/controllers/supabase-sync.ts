/**
 * supabase-sync controller
 */

export default {
  async handle(ctx: any) {
    const body = ctx.request.body || {};
    const { id, title, description, timestamp } = body;

    if (!title) {
      ctx.badRequest('title required');
      return;
    }

    // check if we already have this (from Supabase)
    const existing = await strapi.entityService.findMany('api::entry.entry', {
      filters: { supabase_id: id },
      limit: 1,
    });

    if (existing.length > 0) {
      // update
      await strapi.entityService.update('api::entry.entry', existing[0].id, {
        data: {
          title,
          description,
          timestamp,
        },
      });
      ctx.body = { ok: true, updated: true };
      return;
    }

    // create new
    await strapi.entityService.create('api::entry.entry', {
      data: {
        title,
        description,
        timestamp,
        supabase_id: id,
      },
    });

    ctx.body = { ok: true, created: true };
  },
};

