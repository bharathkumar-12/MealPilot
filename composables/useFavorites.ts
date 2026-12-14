export function useFavorites() {
  const favorites = useFavoritesState();
  const toast = useToast();

  const isFavorite = (id: string) => favorites.value.includes(id);

  function toggle(id: string) {
    if (isFavorite(id)) {
      favorites.value = favorites.value.filter((f) => f !== id);
      toast.push('Removed from favorites', 'info');
    } else {
      favorites.value = [...favorites.value, id];
      toast.push('Saved to favorites');
    }
  }

  return { favorites, isFavorite, toggle };
}
