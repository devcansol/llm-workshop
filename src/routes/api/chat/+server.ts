import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import type { ChatRequest } from '$lib/types/api';
import { MAX_MESSAGES, MAX_MESSAGE_LENGTH } from '$lib/types/api';
import { createChatStream } from '$lib/services/openai';
import { env } from '$env/dynamic/private';

function validateRequest(body: unknown): { valid: true; data: ChatRequest } | { valid: false; error: string } {
	if (!body || typeof body !== 'object') {
		return { valid: false, error: 'Invalid request body.' };
	}

	const { messages, model } = body as Record<string, unknown>;

	if (!Array.isArray(messages) || messages.length === 0) {
		return { valid: false, error: 'Messages array is required and must not be empty.' };
	}

	if (messages.length > MAX_MESSAGES) {
		return { valid: false, error: `Too many messages. Maximum is ${MAX_MESSAGES}.` };
	}

	for (const msg of messages) {
		if (!msg || typeof msg !== 'object') {
			return { valid: false, error: 'Each message must be an object.' };
		}
		const { role, content } = msg as Record<string, unknown>;
		if (role !== 'user' && role !== 'assistant') {
			return { valid: false, error: 'Message role must be "user" or "assistant".' };
		}
		if (typeof content !== 'string' || content.trim().length === 0) {
			return { valid: false, error: 'Message content must be a non-empty string.' };
		}
		if (content.length > MAX_MESSAGE_LENGTH) {
			return { valid: false, error: `Message too long. Maximum is ${MAX_MESSAGE_LENGTH} characters.` };
		}
	}

	if (model !== undefined && typeof model !== 'string') {
		return { valid: false, error: 'Model must be a string.' };
	}

	return {
		valid: true,
		data: {
			messages: messages as ChatRequest['messages'],
			model: model as string | undefined
		}
	};
}

export const POST: RequestHandler = async ({ request }) => {
	if (!env.OPENAI_API_KEY) {
		return json({ error: 'OpenAI API key is not configured.' }, { status: 500 });
	}

	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return json({ error: 'Invalid JSON in request body.' }, { status: 400 });
	}

	const validation = validateRequest(body);
	if (!validation.valid) {
		return json({ error: validation.error }, { status: 400 });
	}

	const stream = createChatStream(env.OPENAI_API_KEY, validation.data);

	return new Response(stream, {
		headers: {
			'Content-Type': 'text/event-stream',
			'Cache-Control': 'no-cache',
			Connection: 'keep-alive'
		}
	});
};
