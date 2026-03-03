<script lang="ts">
	import { sidebarOpen } from '$lib/stores/settings';
	import { sendChatMessage } from '$lib/services/chat-client';
	import Sidebar from '$lib/components/ui/Sidebar.svelte';
	import ChatWindow from '$lib/components/chat/ChatWindow.svelte';

	function handleTemplate(e: CustomEvent<string>) {
		sendChatMessage(e.detail);
	}
</script>

<svelte:head>
	<title>LLM Workshop — Learn about Large Language Models</title>
</svelte:head>

<div class="flex h-full">
	<Sidebar on:template={handleTemplate} />

	<main class="flex flex-1 flex-col overflow-hidden">
		{#if !$sidebarOpen}
			<div class="flex items-center border-b border-gray-800 px-4 py-2">
				<button
					on:click={() => sidebarOpen.set(true)}
					class="rounded-md p-1.5 text-gray-500 transition-colors hover:bg-gray-800 hover:text-gray-300"
					aria-label="Open sidebar"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 20 20"
						fill="currentColor"
						class="h-5 w-5"
					>
						<path
							fill-rule="evenodd"
							d="M2 4.75A.75.75 0 0 1 2.75 4h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 4.75Zm0 10.5a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 0 1.5h-7.5a.75.75 0 0 1-.75-.75ZM2 10a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 10Z"
							clip-rule="evenodd"
						/>
					</svg>
				</button>
				<span class="ml-3 text-sm font-semibold text-gray-200">LLM Workshop</span>
			</div>
		{/if}

		<ChatWindow />
	</main>
</div>
