import OpenAI from 'openai';
import type { ChatRequest } from '$lib/types/api';
import { SYSTEM_PROMPT } from '$lib/config/system-prompt';
import { DEFAULT_MODEL } from '$lib/config/constants';

let client: OpenAI | null = null;

function getClient(apiKey: string): OpenAI {
	if (!client) {
		client = new OpenAI({ apiKey });
	}
	return client;
}

const ERROR_MAP: Record<string, { status: number; message: string }> = {
	rate_limit_exceeded: { status: 429, message: 'Too many requests. Please wait a moment.' },
	invalid_api_key: { status: 500, message: 'Service configuration error.' },
	model_not_found: { status: 400, message: 'Requested model is unavailable.' },
	context_length_exceeded: {
		status: 400,
		message: 'Conversation too long. Please start a new chat.'
	},
	server_error: { status: 502, message: 'OpenAI service is temporarily unavailable.' }
};

function mapError(error: unknown): { status: number; message: string; code: string } {
	if (error instanceof OpenAI.APIError) {
		const code = error.code ?? 'unknown';
		const mapped = ERROR_MAP[code] ?? { status: error.status ?? 500, message: 'Something went wrong. Please try again.' };
		return { ...mapped, code };
	}
	return { status: 500, message: 'Something went wrong. Please try again.', code: 'unknown' };
}

export function createChatStream(apiKey: string, request: ChatRequest): ReadableStream<Uint8Array> {
	const encoder = new TextEncoder();
	const model = request.model ?? DEFAULT_MODEL;

	const inputMessages: OpenAI.Responses.ResponseInputItem[] = request.messages.map((msg) => ({
		type: 'message' as const,
		role: msg.role === 'user' ? ('user' as const) : ('assistant' as const),
		content: msg.content
	}));

	return new ReadableStream({
		async start(controller) {
			try {
				const openai = getClient(apiKey);
				const stream = openai.responses.stream({
					model,
					instructions: SYSTEM_PROMPT,
					input: inputMessages
				});

				stream.on('response.output_text.delta', (event) => {
					const sseData = `event: delta\ndata: ${JSON.stringify({ content: event.delta })}\n\n`;
					controller.enqueue(encoder.encode(sseData));
				});

				stream.on('response.completed', (event) => {
					const usage = event.response.usage;
					if (usage) {
						const sseData = `event: usage\ndata: ${JSON.stringify({
							input_tokens: usage.input_tokens,
							output_tokens: usage.output_tokens,
							total_tokens: usage.total_tokens
						})}\n\n`;
						controller.enqueue(encoder.encode(sseData));
					}
				});

				stream.on('error', (error) => {
					const mapped = mapError(error);
					const sseData = `event: error\ndata: ${JSON.stringify({ message: mapped.message, code: mapped.code })}\n\n`;
					controller.enqueue(encoder.encode(sseData));
					controller.close();
				});

				await stream.finalResponse();

				controller.enqueue(encoder.encode(`event: done\ndata: {}\n\n`));
				controller.close();
			} catch (error) {
				const mapped = mapError(error);
				const sseData = `event: error\ndata: ${JSON.stringify({ message: mapped.message, code: mapped.code })}\n\n`;
				controller.enqueue(encoder.encode(sseData));
				controller.close();
			}
		}
	});
}
