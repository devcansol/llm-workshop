<script lang="ts">
	import { tick } from 'svelte';
	import { chatMessages, isStreaming, streamError } from '$lib/stores/chat';
	import { sendChatMessage } from '$lib/services/chat-client';
	import MessageBubble from './MessageBubble.svelte';
	import TypingIndicator from './TypingIndicator.svelte';
	import InputBar from './InputBar.svelte';

	let scrollContainer: HTMLDivElement;
	let showWelcome = true;

	$: if ($chatMessages.length > 0) {
		showWelcome = false;
	}

	$: if ($chatMessages || $isStreaming) {
		scrollToBottom();
	}

	async function scrollToBottom() {
		await tick();
		if (scrollContainer) {
			scrollContainer.scrollTop = scrollContainer.scrollHeight;
		}
	}

	function handleSend(e: CustomEvent<string>) {
		sendChatMessage(e.detail);
	}
</script>

<div class="flex h-full flex-col">
	<div bind:this={scrollContainer} class="flex-1 overflow-y-auto">
		{#if showWelcome}
			<div class="flex h-full items-center justify-center p-8">
				<div class="max-w-lg text-center">
					<div
						class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-600/20 text-brand-400"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="currentColor"
							class="h-8 w-8"
						>
							<path
								d="M11.7 2.805a.75.75 0 0 1 .6 0A60.65 60.65 0 0 1 22.83 8.72a.75.75 0 0 1-.231 1.337 49.948 49.948 0 0 0-9.902 3.912l-.003.002-.34.18a.75.75 0 0 1-.707 0A50.88 50.88 0 0 0 7.5 12.174v-.224c0-.131.067-.248.172-.311a54.615 54.615 0 0 1 4.653-2.52.75.75 0 0 0-.65-1.352 56.123 56.123 0 0 0-4.78 2.589 1.858 1.858 0 0 0-.859 1.228 49.803 49.803 0 0 0-4.634-1.527.75.75 0 0 1-.231-1.337A60.653 60.653 0 0 1 11.7 2.805Z"
							/>
							<path
								d="M13.06 15.473a48.45 48.45 0 0 1 7.666-3.282c.134 1.414.22 2.843.255 4.284a.75.75 0 0 1-.46.711 47.87 47.87 0 0 0-8.105 4.342.75.75 0 0 1-.832 0 47.87 47.87 0 0 0-8.104-4.342.75.75 0 0 1-.461-.71c.035-1.442.121-2.87.255-4.286a48.4 48.4 0 0 1 7.667 3.282 49.85 49.85 0 0 0-1.313.842.75.75 0 1 0 .786 1.278 48.32 48.32 0 0 1 1.282-.788 49.32 49.32 0 0 1 1.282.788.75.75 0 1 0 .786-1.278 49.96 49.96 0 0 0-1.313-.842Z"
							/>
						</svg>
					</div>
					<h1 class="mb-3 text-2xl font-bold text-gray-50">LLM Workshop</h1>
					<p class="mb-6 text-gray-400">
						Your AI-powered mentor for learning about Large Language Models. Ask anything about
						transformers, prompt engineering, RAG, agents, and more.
					</p>
					<p class="text-sm text-gray-500">
						Type a message below or pick a template from the sidebar to get started.
					</p>
				</div>
			</div>
		{:else}
			<div class="mx-auto max-w-3xl py-4">
				{#each $chatMessages as message, i (message.timestamp + '-' + i)}
					<MessageBubble
						{message}
						isLast={i === $chatMessages.length - 1}
						streaming={$isStreaming}
					/>
				{/each}
				<TypingIndicator
					visible={$isStreaming &&
						$chatMessages[$chatMessages.length - 1]?.role === 'assistant' &&
						$chatMessages[$chatMessages.length - 1]?.content === ''}
				/>
			</div>
		{/if}

		{#if $streamError}
			<div class="mx-auto max-w-3xl px-4 pb-2">
				<div class="rounded-lg border border-red-800 bg-red-950/50 px-4 py-3 text-sm text-red-300">
					{$streamError}
				</div>
			</div>
		{/if}
	</div>

	<InputBar disabled={$isStreaming} on:send={handleSend} />
</div>
