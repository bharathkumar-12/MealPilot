import type { AIResponse, ChatMessage } from '~/types/app';

interface ChatReply {
  response: AIResponse;
  source: 'openai' | 'offline';
}

export function useAssistant() {
  const messages = useState<ChatMessage[]>('mp:chat', () => []);
  const loading = useState<boolean>('mp:chat-loading', () => false);
  const error = useState<string | null>('mp:chat-error', () => null);
  const lastQuery = useState<string>('mp:chat-last', () => '');
  const { profile } = useProfile();
  const history = useHistory();

  async function send(text: string) {
    const content = text.trim().slice(0, 500);
    if (!content || loading.value) return;

    error.value = null;
    lastQuery.value = content;
    messages.value = [
      ...messages.value,
      { id: crypto.randomUUID(), role: 'user', content, timestamp: Date.now() },
    ];
    loading.value = true;

    try {
      const reply = await $fetch<ChatReply>('/api/ai/chat', {
        method: 'POST',
        body: {
          messages: messages.value.slice(-8).map((m) => ({ role: m.role, content: m.content })),
          profile: profile.value,
        },
      });
      messages.value = [
        ...messages.value,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: reply.response.summary,
          response: reply.response,
          source: reply.source,
          timestamp: Date.now(),
        },
      ];
      history.add(content, reply.response.title);
    } catch (e) {
      const status = (e as { statusCode?: number }).statusCode;
      error.value =
        status === 429
          ? 'You’re sending messages quickly. Give it a few seconds and try again.'
          : 'Something went wrong reaching the assistant. Please try again.';
    } finally {
      loading.value = false;
    }
  }

  const retry = () => send(lastQuery.value);

  function clear() {
    messages.value = [];
    error.value = null;
  }

  return { messages, loading, error, send, retry, clear };
}
