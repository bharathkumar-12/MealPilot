import type { Profile } from '~/types/app';

export function useProfile() {
  const profile = useProfileState();
  const dialogOpen = useState<boolean>('mp:profile-dialog', () => false);

  function update(patch: Partial<Profile>) {
    profile.value = { ...profile.value, ...patch, onboarded: true };
  }

  return {
    profile,
    dialogOpen,
    proteinGoal: computed(() => proteinTarget(profile.value)),
    update,
    openDialog: () => (dialogOpen.value = true),
    closeDialog: () => (dialogOpen.value = false),
  };
}
