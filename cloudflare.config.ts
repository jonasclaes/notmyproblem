import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'notmyproblem',
		compatibilityDate: '2026-12-17',
		compatibilityFlags: ['nodejs_compat'],
		placement: { mode: 'smart' },
		observability: { enabled: true },
		domains: ['notmyproblem.cloud'],
		workersDev: true,
		previewUrls: true,
		env: {
			DATABASE: bindings.d1({
				id: '90ce4425-62d9-4945-b705-94150e3fc68c',
				name: 'notmyproblem'
			}),
			AI: bindings.ai(),
			ASSETS: bindings.assets()
		}
	}
});
