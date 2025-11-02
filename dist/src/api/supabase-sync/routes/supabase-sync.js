"use strict";
/**
 * supabase-sync router
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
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
