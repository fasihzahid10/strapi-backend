"use strict";
const fetch = (...args) => import("node-fetch").then(({ default: fetch }) => fetch(...args));

module.exports = {
  async afterCreate(event) {
    const { result } = event;
    if (result.supabase_id) return;

    const edgeUrl = process.env.SUPABASE_EDGE_URL;
    const token = process.env.SUPABASE_EDGE_TOKEN;

    if (edgeUrl) {
      const res = await fetch(edgeUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          title: result.title,
          description: result.description,
          timestamp: result.timestamp,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.id) {
        await strapi.entityService.update("api::entry.entry", result.id, {
          data: { supabase_id: data.id },
        });
      }
    }

    const revalidateUrl = process.env.NEXT_REVALIDATE_URL;
    const secret = process.env.REVALIDATE_SECRET;
    if (revalidateUrl) {
      await fetch(revalidateUrl, {
        method: "POST",
        headers: {
          "x-secret": secret || "",
        },
      }).catch(() => {});
    }
  },
};
