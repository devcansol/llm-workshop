<script lang="ts">
	import type { ChatMessage } from '$lib/types/chat';
	import { renderMarkdown } from '$lib/utils/markdown';
	import { formatUsageSummary } from '$lib/utils/tokens';

	export let message: ChatMessage;
	export let isLast: boolean = false;
	export let streaming: boolean = false;

	$: isUser = message.role === 'user';
	$: renderedContent = isUser ? message.content : renderMarkdown(message.content);
	$: showCursor = isLast && streaming && message.role === 'assistant';
</script>

<div class="flex gap-3 px-4 py-3 {isUser ? 'justify-end' : ''}">
	{#if !isUser}
		<div
			class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white"
		>
			AI
		</div>
	{/if}

	<div class="max-w-[85%] min-w-0 {isUser ? 'order-first' : ''}">
		<div
			class="rounded-2xl px-4 py-3 {isUser
				? 'bg-brand-600 text-white rounded-br-md'
				: 'bg-gray-800 text-gray-100 rounded-bl-md'}"
		>
			{#if isUser}
				<p class="whitespace-pre-wrap break-words">{message.content}</p>
			{:else}
				<div class="prose-chat break-words">
					{@html renderedContent}{#if showCursor}<span
							class="inline-block h-5 w-1.5 animate-pulse bg-brand-400 align-text-bottom"
						></span>{/if}
				</div>
			{/if}
		</div>

		{#if message.tokenUsage}
			<div class="mt-1 text-xs text-gray-500 {isUser ? 'text-right' : ''}">
				{formatUsageSummary(message.tokenUsage)}
			</div>
		{/if}
	</div>

	{#if isUser}
		<div
			class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-700 text-sm font-bold text-gray-300"
		>
			You
		</div>
	{/if}
</div>
