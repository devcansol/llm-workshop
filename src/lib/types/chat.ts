export interface ChatMessage {
	role: 'user' | 'assistant';
	content: string;
	tokenUsage?: TokenUsage;
	timestamp: number;
}

export interface TokenUsage {
	input_tokens: number;
	output_tokens: number;
	total_tokens: number;
}

export interface ChatSession {
	id: string;
	messages: ChatMessage[];
	createdAt: number;
}

export type StreamEventType = 'delta' | 'usage' | 'error' | 'done';

export interface StreamDeltaEvent {
	type: 'delta';
	content: string;
}

export interface StreamUsageEvent {
	type: 'usage';
	input_tokens: number;
	output_tokens: number;
	total_tokens: number;
}

export interface StreamErrorEvent {
	type: 'error';
	message: string;
	code: string;
}

export interface StreamDoneEvent {
	type: 'done';
}

export type StreamEvent = StreamDeltaEvent | StreamUsageEvent | StreamErrorEvent | StreamDoneEvent;
