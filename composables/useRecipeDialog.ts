/** Global "open this recipe" state so any card can launch the detail dialog. */
export function useRecipeDialog() {
  const openId = useState<string | null>('mp:recipe-open', () => null);
  return {
    openId,
    open: (id: string) => (openId.value = id),
    close: () => (openId.value = null),
  };
}
