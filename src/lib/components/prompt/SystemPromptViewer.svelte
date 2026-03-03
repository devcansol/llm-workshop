<script lang="ts">
	import { showSystemPrompt } from '$lib/stores/settings';
	import { SYSTEM_PROMPT } from '$lib/config/system-prompt';
	import { renderMarkdown } from '$lib/utils/markdown';

	$: renderedPrompt = renderMarkdown('```\n' + SYSTEM_PROMPT + '\n```');
</script>

<div class="space-y-2">
	<button
		on:click={() => showSystemPrompt.update((v) => !v)}
		class="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-gray-800"
	>
		<span class="flex items-center gap-2">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 20 20"
				fill="currentColor"
				class="h-4 w-4"
			>
				<path
					fill-rule="evenodd"
					d="M3.28 2.22a.75.75 0 0 0-1.06 1.06l14.5 14.5a.75.75 0 1 0 1.06-1.06l-1.745-1.745a10.029 10.029 0 0 0 3.3-4.38 1.651 1.651 0 0 0 0-1.185A10.004 10.004 0 0 0 9.999 3a9.956 9.956 0 0 0-4.744 1.194L3.28 2.22ZM7.752 6.69l1.092 1.092a2.5 2.5 0 0 1 3.374 3.373l1.091 1.092a4 4 0 0 0-5.557-5.557Z"
					clip-rule="evenodd"
				/>
				<path
					d="m10.748 13.93 2.523 2.523a9.987 9.987 0 0 1-3.27.547c-4.258 0-7.894-2.66-9.337-6.41a1.651 1.651 0 0 1 0-1.186A10.007 10.007 0 0 1 2.839 6.02L6.07 9.252a4 4 0 0 0 4.678 4.678Z"
				/>
			</svg>
			System Prompt
		</span>
		<span class="text-xs text-gray-500">
			{$showSystemPrompt ? 'Hide' : 'Show'}
		</span>
	</button>

	{#if $showSystemPrompt}
		<div
			class="mx-2 max-h-[50vh] overflow-y-auto rounded-lg border border-gray-700 bg-gray-900 p-3"
		>
			<div class="mb-2 text-xs font-semibold uppercase tracking-wider text-brand-400">
				Active System Prompt
			</div>
			<div class="prose-chat text-xs leading-relaxed">
				{@html renderedPrompt}
			</div>
		</div>
	{/if}
</div>
