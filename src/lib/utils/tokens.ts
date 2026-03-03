import type { TokenUsage } from '$lib/types/chat';

export function formatTokenCount(count: number): string {
	if (count >= 1000) {
		return `${(count / 1000).toFixed(1)}k`;
	}
	return count.toString();
}

export function formatUsageSummary(usage: TokenUsage): string {
	return `${formatTokenCount(usage.input_tokens)} in / ${formatTokenCount(usage.output_tokens)} out`;
}
