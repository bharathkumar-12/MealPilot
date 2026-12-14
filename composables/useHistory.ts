import type { HistoryEntry } from '~/types/app';

export function useHistory() {
  const entries = useHistoryState();

  function add(query: string, title: string) {
    const entry: HistoryEntry = { id: crypto.randomUUID(), query, title, timestamp: Date.now() };
    const withoutDupes = entries.value.filter((e) => e.query.toLowerCase() !== query.toLowerCase());
    entries.value = [entry, ...withoutDupes].slice(0, 30);
  }

  const remove = (id: string) => {
    entries.value = entries.value.filter((e) => e.id !== id);
  };

  const clear = () => {
    entries.value = [];
  };

  return { entries, add, remove, clear };
}
