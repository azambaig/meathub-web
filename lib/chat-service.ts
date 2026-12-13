import { apiRequest, baseUrl } from './api-client';
import type { AgentEvent } from '@/types/agent';
export type ChatReply = { message: string; products: Array<{ product_name: string; price_per_kg: number; available_stock_kg: number; available: boolean }>; requires_confirmation: boolean; session_id?: string };
// The current Python repository does not expose a chat route. This uses the declared contract once implemented.
export function sendChat(message: string, sessionId?: string) {
  return apiRequest<ChatReply>('/chat', { method: 'POST', body: JSON.stringify({ message, session_id: sessionId }) });
}
export async function checkHealth() { return apiRequest<{ status: string }>('/health'); }
export async function streamAgentEvents(sessionId: string, onEvent: (event: AgentEvent) => void, signal?: AbortSignal) {
  const response = await fetch(`${baseUrl}/chat/${encodeURIComponent(sessionId)}/events`, { headers: { Accept: 'text/event-stream' }, signal });
  if (!response.ok || !response.body) throw new Error('Activity stream is unavailable');
  const reader = response.body.getReader(); const decoder = new TextDecoder(); let buffer = '';
  while (true) { const { value, done } = await reader.read(); if (done) break; buffer += decoder.decode(value, { stream: true }); const rows = buffer.split('\n\n'); buffer = rows.pop() || ''; for (const row of rows) { const data = row.split('\n').find(line => line.startsWith('data:'))?.slice(5).trim(); if (data) { try { onEvent(JSON.parse(data) as AgentEvent); } catch { /* ignore malformed events */ } } } }
}
