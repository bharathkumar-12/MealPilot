import type { HistoryEntry } from '~/types/ai';

export const useHistory = () => {
  const entries = ref<HistoryEntry[]>([]);

  const load = () => {
    if (!process.client) return;
    try {
      entries.value = JSON.parse(
        localStorage.getItem('mealpilot_history') || '[]',
      );
    } catch {
      entries.value = [];
    }
  };

  const clear = () => {
    entries.value = [];
    if (process.client) {
      localStorage.removeItem('mealpilot_history');
    }
  };

  const remove = (id: string) => {
    entries.value = entries.value.filter((e) => e.id !== id);
    if (process.client) {
      localStorage.setItem('mealpilot_history', JSON.stringify(entries.value));
    }
  };

  onMounted(load);

  return {
    entries,
    load,
    clear,
    remove,
  };
};
