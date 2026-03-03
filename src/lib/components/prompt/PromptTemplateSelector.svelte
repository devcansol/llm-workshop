<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import { PROMPT_TEMPLATES, TEMPLATE_CATEGORIES } from '$lib/config/prompt-templates';

	const dispatch = createEventDispatcher<{ select: string }>();

	let expandedCategory: string | null = TEMPLATE_CATEGORIES[0] ?? null;

	function toggleCategory(category: string) {
		expandedCategory = expandedCategory === category ? null : category;
	}

	function selectTemplate(prompt: string) {
		dispatch('select', prompt);
	}
</script>

<div class="space-y-1">
	<h3 class="px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
		Prompt Templates
	</h3>
	{#each TEMPLATE_CATEGORIES as category}
		<div>
			<button
				on:click={() => toggleCategory(category)}
				class="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-gray-800"
			>
				<span>{category}</span>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 20 20"
					fill="currentColor"
					class="h-4 w-4 transition-transform {expandedCategory === category
						? 'rotate-180'
						: ''}"
				>
					<path
						fill-rule="evenodd"
						d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
						clip-rule="evenodd"
					/>
				</svg>
			</button>
			{#if expandedCategory === category}
				<div class="ml-2 space-y-0.5 border-l border-gray-800 pl-2">
					{#each PROMPT_TEMPLATES.filter((t) => t.category === category) as template}
						<button
							on:click={() => selectTemplate(template.prompt)}
							class="group w-full rounded-md px-2 py-1.5 text-left transition-colors hover:bg-gray-800"
						>
							<div class="text-sm text-gray-300 group-hover:text-gray-100">
								{template.title}
							</div>
							<div class="text-xs text-gray-500">{template.description}</div>
						</button>
					{/each}
				</div>
			{/if}
		</div>
	{/each}
</div>
