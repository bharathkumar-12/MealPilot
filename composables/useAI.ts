import type { AIResponse, ChatMessage, UserContext } from '~/types/ai';

export const useAI = () => {
  const messages = ref<ChatMessage[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);
  const context = ref<UserContext>({});
  const isMockMode = ref(false);

  const sendMessage = async (content: string) => {
    error.value = null;
    isLoading.value = true;

    const userMessage: ChatMessage = {
      role: 'user',
      content,
      timestamp: Date.now(),
    };
    messages.value.push(userMessage);

    try {
      const response = await $fetch<{
        response?: AIResponse;
        error?: string;
        mock?: boolean;
      }>('/api/ai/chat', {
        method: 'POST',
        body: {
          messages: messages.value.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          context: context.value,
        },
      });

      // Track if we're in mock mode
      if (response.mock) {
        isMockMode.value = true;
      }

      if (response.error && !response.response) {
        error.value = response.error;
        return null;
      }

      const aiMessage: ChatMessage = {
        role: 'assistant',
        content: response.response?.summary || '',
        response: response.response,
        timestamp: Date.now(),
      };
      messages.value.push(aiMessage);

      // Save to history
      if (response.response) {
        saveToHistory(content, response.response);
      }

      return response.response;
    } catch (err) {
      error.value = 'Failed to get AI response';
      return null;
    } finally {
      isLoading.value = false;
    }
  };

  const setContext = (newContext: Partial<UserContext>) => {
    context.value = { ...context.value, ...newContext };
  };

  const clearConversation = () => {
    messages.value = [];
  };

  return {
    messages,
    isLoading,
    error,
    context,
    isMockMode,
    sendMessage,
    setContext,
    clearConversation,
  };
};

function saveToHistory(query: string, response: AIResponse) {
  if (!process.client) return;
  try {
    const history = JSON.parse(
      localStorage.getItem('mealpilot_history') || '[]',
    );
    history.unshift({
      id: crypto.randomUUID(),
      query,
      response,
      timestamp: Date.now(),
    });
    // Keep last 20 entries
    localStorage.setItem(
      'mealpilot_history',
      JSON.stringify(history.slice(0, 20)),
    );
  } catch {
    // ignore storage errors
  }
}
