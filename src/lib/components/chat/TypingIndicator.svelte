<script lang="ts">
	export let visible: boolean = false;
</script>

{#if visible}
	<div class="flex gap-3 px-4 py-3">
		<div
			class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white"
		>
			AI
		</div>
		<div class="flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-gray-800 px-4 py-3">
			<span class="h-2 w-2 animate-bounce rounded-full bg-gray-500" style="animation-delay: 0ms"
			></span>
			<span
				class="h-2 w-2 animate-bounce rounded-full bg-gray-500"
				style="animation-delay: 150ms"
			></span>
			<span
				class="h-2 w-2 animate-bounce rounded-full bg-gray-500"
				style="animation-delay: 300ms"
			></span>
		</div>
	</div>
{/if}
