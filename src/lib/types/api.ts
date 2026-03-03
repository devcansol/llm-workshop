export interface ChatRequest {
	messages: Array<{
		role: 'user' | 'assistant';
		content: string;
	}>;
	model?: string;
}

export interface ChatErrorResponse {
	error: string;
	code?: string;
}

export const MAX_MESSAGES = 100;
export const MAX_MESSAGE_LENGTH = 50_000;
