export function useGroceries() {
  const state = useGroceryState();
  const { plan } = usePlanner();
  const { profile } = useProfile();
  const toast = useToast();

  const items = computed(() => buildGroceryList(plan.value, profile.value.household));
  const groups = computed(() => groupByAisle(items.value));

  const totalCount = computed(() => items.value.length + state.value.extras.length);
  const doneCount = computed(
    () =>
      items.value.filter((i) => state.value.checked[i.key]).length +
      state.value.extras.filter((e) => e.done).length,
  );

  const toggle = (key: string) => {
    state.value = {
      ...state.value,
      checked: { ...state.value.checked, [key]: !state.value.checked[key] },
    };
  };

  function addExtra(text: string) {
    const clean = text.trim().slice(0, 80);
    if (!clean) return;
    state.value = {
      ...state.value,
      extras: [...state.value.extras, { id: crypto.randomUUID(), text: clean, done: false }],
    };
  }

  const toggleExtra = (id: string) => {
    state.value = {
      ...state.value,
      extras: state.value.extras.map((e) => (e.id === id ? { ...e, done: !e.done } : e)),
    };
  };

  const removeExtra = (id: string) => {
    state.value = { ...state.value, extras: state.value.extras.filter((e) => e.id !== id) };
  };

  function resetChecks() {
    state.value = {
      checked: {},
      extras: state.value.extras.map((e) => ({ ...e, done: false })),
    };
  }

  async function copy() {
    const extras = state.value.extras.map((e) => `  - ${e.text}`).join('\n');
    const text = groceriesAsText(items.value) + (extras ? `\n\nEXTRAS\n${extras}` : '');
    try {
      await navigator.clipboard.writeText(text);
      toast.push('Shopping list copied');
    } catch {
      toast.push('Copy is blocked by your browser', 'error');
    }
  }

  return {
    state,
    items,
    groups,
    totalCount,
    doneCount,
    toggle,
    addExtra,
    toggleExtra,
    removeExtra,
    resetChecks,
    copy,
  };
}
