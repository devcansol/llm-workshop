<script lang="ts">
	import { createEventDispatcher } from 'svelte';

	export let disabled: boolean = false;

	const dispatch = createEventDispatcher<{ send: string }>();

	let inputValue = '';
	let textareaEl: HTMLTextAreaElement;

	function handleSend() {
		const trimmed = inputValue.trim();
		if (!trimmed || disabled) return;
		dispatch('send', trimmed);
		inputValue = '';
		if (textareaEl) {
			textareaEl.style.height = 'auto';
		}
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault();
			handleSend();
		}
	}

	function autoResize(e: Event) {
		const target = e.target as HTMLTextAreaElement;
		target.style.height = 'auto';
		target.style.height = Math.min(target.scrollHeight, 200) + 'px';
	}
</script>

<div class="border-t border-gray-800 bg-gray-950 px-4 py-3">
	<div class="mx-auto flex max-w-3xl items-end gap-3">
		<div class="relative min-h-[44px] flex-1">
			<textarea
				bind:this={textareaEl}
				bind:value={inputValue}
				on:keydown={handleKeydown}
				on:input={autoResize}
				{disabled}
				rows="1"
				placeholder="Ask me anything about LLMs..."
				class="w-full resize-none rounded-xl border border-gray-700 bg-gray-900 px-4 py-3 text-gray-100 placeholder-gray-500 transition-colors focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 disabled:opacity-50"
			></textarea>
		</div>
		<button
			on:click={handleSend}
			disabled={disabled || !inputValue.trim()}
			class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white transition-colors hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-40"
			aria-label="Send message"
		>
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="h-5 w-5">
				<path
					d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z"
				/>
			</svg>
		</button>
	</div>
</div>
