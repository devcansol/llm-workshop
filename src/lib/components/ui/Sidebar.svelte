<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import { sidebarOpen } from '$lib/stores/settings';
	import { chatMessages, totalTokens } from '$lib/stores/chat';
	import { formatTokenCount } from '$lib/utils/tokens';
	import PromptTemplateSelector from '$lib/components/prompt/PromptTemplateSelector.svelte';
	import SystemPromptViewer from '$lib/components/prompt/SystemPromptViewer.svelte';

	const dispatch = createEventDispatcher<{ template: string }>();

	function handleTemplateSelect(e: CustomEvent<string>) {
		dispatch('template', e.detail);
	}

	function handleNewChat() {
		chatMessages.clear();
	}
</script>

{#if $sidebarOpen}
	<aside
		class="flex h-full w-72 flex-col border-r border-gray-800 bg-gray-900"
	>
		<div class="flex items-center justify-between border-b border-gray-800 px-4 py-3">
			<h2 class="text-sm font-semibold text-gray-200">LLM Workshop</h2>
			<button
				on:click={() => sidebarOpen.set(false)}
				class="rounded-md p-1 text-gray-500 transition-colors hover:bg-gray-800 hover:text-gray-300"
				aria-label="Close sidebar"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 20 20"
					fill="currentColor"
					class="h-4 w-4"
				>
					<path
						fill-rule="evenodd"
						d="M2 4.75A.75.75 0 0 1 2.75 4h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 4.75Zm0 10.5a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 0 1.5h-7.5a.75.75 0 0 1-.75-.75ZM2 10a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 10Z"
						clip-rule="evenodd"
					/>
				</svg>
			</button>
		</div>

		<div class="px-3 py-3">
			<button
				on:click={handleNewChat}
				class="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-700 px-3 py-2 text-sm text-gray-300 transition-colors hover:border-gray-600 hover:bg-gray-800"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 20 20"
					fill="currentColor"
					class="h-4 w-4"
				>
					<path
						d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z"
					/>
				</svg>
				New Chat
			</button>
		</div>

		<div class="flex-1 overflow-y-auto px-1 py-2">
			<PromptTemplateSelector on:select={handleTemplateSelect} />

			<div class="mt-6">
				<SystemPromptViewer />
			</div>
		</div>

		{#if $totalTokens.total > 0}
			<div class="border-t border-gray-800 px-4 py-3">
				<div class="text-xs text-gray-500">
					<div class="flex justify-between">
						<span>Session Tokens</span>
						<span class="text-gray-400">{formatTokenCount($totalTokens.total)}</span>
					</div>
					<div class="mt-1 flex justify-between">
						<span>Input / Output</span>
						<span class="text-gray-400">
							{formatTokenCount($totalTokens.input)} / {formatTokenCount($totalTokens.output)}
						</span>
					</div>
				</div>
			</div>
		{/if}
	</aside>
{/if}
