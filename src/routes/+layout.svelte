<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { onMount } from 'svelte';

	let { children } = $props();

	onMount(() => {
		const root = document.documentElement;
		const fallback = Number(root.dataset.revealFallback);
		if (fallback) window.clearTimeout(fallback);
		root.dataset.hydrated = '';
	});
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
{@render children()}
