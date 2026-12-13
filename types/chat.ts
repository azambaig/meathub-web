import type { Product } from './product';
export type ChatMessage = { id: string; role: 'assistant' | 'user'; text: string; products?: Product[]; pending?: boolean; error?: boolean };
