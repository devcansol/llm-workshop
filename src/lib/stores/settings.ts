import { writable } from 'svelte/store';
import { DEFAULT_MODEL } from '$lib/config/constants';

export const selectedModel = writable(DEFAULT_MODEL);

export const showSystemPrompt = writable(false);

export const sidebarOpen = writable(true);
