import type { DrizzleD1Database } from 'drizzle-orm/d1';
import * as schema from '#lib/server/db/schema.ts';

// See https://svelte.dev/docs/kit/types#app
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			db: DrizzleD1Database<typeof schema>;
		}
		// interface PageData {}
		// interface PageState {}
	}
}

export {};
