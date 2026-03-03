export interface PromptTemplate {
	id: string;
	category: string;
	title: string;
	prompt: string;
	description: string;
}

export const PROMPT_TEMPLATES: PromptTemplate[] = [
	{
		id: 'fundamentals-transformers',
		category: 'Fundamentals',
		title: 'How Transformers Work',
		prompt: 'Explain how the transformer architecture works, including self-attention and positional encoding. Use a simple analogy to make it intuitive.',
		description: 'Core architecture behind modern LLMs'
	},
	{
		id: 'fundamentals-tokenization',
		category: 'Fundamentals',
		title: 'Tokenization Explained',
		prompt: 'What is tokenization in LLMs? How do BPE and SentencePiece work? Why does tokenization matter for performance and cost?',
		description: 'How text becomes numbers for LLMs'
	},
	{
		id: 'fundamentals-embeddings',
		category: 'Fundamentals',
		title: 'Understanding Embeddings',
		prompt: 'What are embeddings in the context of LLMs? How are they created, and how are they used in practice for tasks like search and classification?',
		description: 'Vector representations of text'
	},
	{
		id: 'prompt-eng-cot',
		category: 'Prompt Engineering',
		title: 'Chain-of-Thought Prompting',
		prompt: 'Teach me chain-of-thought prompting. When should I use it, and can you show me examples of how it improves LLM reasoning?',
		description: 'Step-by-step reasoning technique'
	},
	{
		id: 'prompt-eng-few-shot',
		category: 'Prompt Engineering',
		title: 'Few-Shot Learning',
		prompt: 'What are few-shot examples in prompt engineering? How many examples should I provide, and what makes a good few-shot example?',
		description: 'Learning from examples in the prompt'
	},
	{
		id: 'prompt-eng-system',
		category: 'Prompt Engineering',
		title: 'System Prompt Design',
		prompt: 'What makes an effective system prompt? Walk me through the best practices for designing system prompts, with examples.',
		description: 'Crafting effective system instructions'
	},
	{
		id: 'rag-overview',
		category: 'RAG',
		title: 'RAG Architecture',
		prompt: 'How does Retrieval-Augmented Generation work? Walk me through the full pipeline from document ingestion to response generation.',
		description: 'Full RAG pipeline overview'
	},
	{
		id: 'rag-chunking',
		category: 'RAG',
		title: 'Chunking Strategies',
		prompt: 'What are the different strategies for chunking documents in a RAG pipeline? How do I choose the right chunk size and overlap?',
		description: 'Breaking documents into retrievable pieces'
	},
	{
		id: 'rag-vector-db',
		category: 'RAG',
		title: 'Vector Databases',
		prompt: 'Compare the popular vector databases (Pinecone, Weaviate, Chroma, pgvector, Qdrant). When should I use each one?',
		description: 'Choosing the right vector store'
	},
	{
		id: 'agents-react',
		category: 'Agents',
		title: 'The ReAct Pattern',
		prompt: 'Explain the ReAct (Reasoning + Acting) pattern for LLM agents. How does it work, and when should I use it versus a simple chain?',
		description: 'Reasoning and acting framework'
	},
	{
		id: 'agents-tool-use',
		category: 'Agents',
		title: 'Function Calling & Tools',
		prompt: 'How does function calling (tool use) work with LLMs? Show me how to define tools and handle the LLM\'s tool call requests.',
		description: 'Giving LLMs the ability to take actions'
	},
	{
		id: 'orchestration-patterns',
		category: 'Orchestration',
		title: 'LLM Orchestration Patterns',
		prompt: 'What are the common orchestration patterns for LLM applications? Compare chains, routers, map-reduce, and graph-based workflows.',
		description: 'Composing complex LLM workflows'
	},
	{
		id: 'orchestration-multi-agent',
		category: 'Orchestration',
		title: 'Multi-Agent Systems',
		prompt: 'How do multi-agent LLM systems work? When should I use multiple agents versus a single agent with multiple tools?',
		description: 'Coordinating multiple AI agents'
	},
	{
		id: 'finetune-when',
		category: 'Fine-tuning',
		title: 'Fine-tuning vs RAG',
		prompt: 'When should I fine-tune an LLM versus using RAG? What are the trade-offs in cost, performance, and maintainability?',
		description: 'Choosing the right customization approach'
	},
	{
		id: 'finetune-techniques',
		category: 'Fine-tuning',
		title: 'Fine-tuning Techniques',
		prompt: 'Explain the main fine-tuning approaches: full fine-tuning, LoRA, QLoRA, RLHF, and DPO. When should I use each?',
		description: 'Methods for customizing LLMs'
	},
	{
		id: 'eval-benchmarks',
		category: 'Evaluation',
		title: 'LLM Evaluation',
		prompt: 'How do I evaluate an LLM application? What metrics should I track, and how do I set up automated evals alongside human evaluation?',
		description: 'Measuring LLM application quality'
	},
	{
		id: 'limitations-hallucination',
		category: 'Limitations',
		title: 'Understanding Hallucination',
		prompt: 'Why do LLMs hallucinate? What techniques can I use to detect and reduce hallucinations in production applications?',
		description: 'When LLMs generate false information'
	},
	{
		id: 'limitations-safety',
		category: 'Limitations',
		title: 'LLM Safety & Guardrails',
		prompt: 'What are the key safety considerations when deploying LLMs? How do I protect against prompt injection, jailbreaking, and data leakage?',
		description: 'Securing LLM applications'
	}
];

export const TEMPLATE_CATEGORIES = [...new Set(PROMPT_TEMPLATES.map((t) => t.category))];
