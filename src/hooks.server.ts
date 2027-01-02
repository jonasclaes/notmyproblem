import type { Handle } from '@sveltejs/kit/hooks';
import { env } from 'cloudflare:workers';
import { drizzle } from 'drizzle-orm/d1';
import * as schema from '#lib/server/db/schema.ts';

export const handle = (async ({ event, resolve }) => {
	event.locals.db = drizzle(env.DATABASE, { schema });

	return await resolve(event);
}) satisfies Handle;
