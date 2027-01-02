<script lang="ts">
	import { resolve } from '$app/paths';

	let {
		notMyProblem,
		link = false
	}: { notMyProblem: { id: number; status: string; reason: string }; link?: boolean } = $props();
</script>

{#if link}
	<a
		href={resolve('/reasons/[id]', { id: String(notMyProblem.id) })}
		class="card bg-base-100 shadow-xl text-wrap hover:scale-105 transition-all duration-300"
	>
		<div class="card-body">
			<h2 class="card-title">
				{notMyProblem.status}! <span class="opacity-30 font-mono">#{notMyProblem.id}</span>
			</h2>
			<p>{notMyProblem.reason}</p>
		</div>
	</a>
{:else}
	<div class="card bg-base-100 shadow-xl text-wrap">
		<div class="card-body">
			<h2 class="card-title">
				{notMyProblem.status}! <span class="opacity-30 font-mono">#{notMyProblem.id}</span>
			</h2>
			<p>{notMyProblem.reason}</p>
		</div>
	</div>
{/if}
