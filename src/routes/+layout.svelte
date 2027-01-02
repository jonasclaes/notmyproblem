<script lang="ts">
	import '../app.css';
	import Shell from '#lib/components/Shell.svelte';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import type { MenuItem } from '#lib/components/menu.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const menuItems: MenuItem[] = [
		{ href: '/', text: 'Home' },
		{ href: '/reasons', text: 'History' }
	];
</script>

<svelte:head>
	<script
		defer
		data-website-id="dcbd86f7-f89b-4bab-a089-362a08423860"
		src="https://umami.jonasclaes.be/script.js"
	></script>
</svelte:head>

<div>
	<Shell {menuItems}>
		<Header />

		<main>
			{@render children()}
		</main>

		<Footer />
	</Shell>
</div>
