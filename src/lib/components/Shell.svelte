<script lang="ts" module>
	import type { MenuItem } from './menu';

	export type ShellContext = {
		menuItems: MenuItem[];
		toggleDrawer: () => void;
	};

	export const shellContextName = 'shellContext';
</script>

<script lang="ts">
	import { resolve } from '$app/paths';
	import { setContext, type Snippet } from 'svelte';

	let { menuItems, children }: { menuItems: MenuItem[]; children: Snippet } = $props();

	let isDrawerOpen = $state(false);

	const toggleDrawer = () => {
		isDrawerOpen = !isDrawerOpen;
	};

	setContext<ShellContext>(shellContextName, {
		get menuItems() {
			return menuItems;
		},
		toggleDrawer
	});
</script>

<div class="drawer">
	<input id="my-drawer" type="checkbox" class="drawer-toggle" bind:checked={isDrawerOpen} />
	<div class="drawer-content">
		{@render children()}
	</div>
	<div class="drawer-side">
		<label for="my-drawer" class="drawer-overlay"></label>
		<ul class="menu p-4 w-80 h-full bg-base-200">
			<li>
				<p class="normal-case text-xl">NotMyProblem</p>
			</li>
			{#each menuItems as item (item.href)}
				<li><a href={resolve(item.href)} onclick={toggleDrawer}>{item.text}</a></li>
			{/each}
		</ul>
	</div>
</div>
