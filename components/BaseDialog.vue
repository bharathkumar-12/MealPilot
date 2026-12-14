<script setup lang="ts">
/**
 * Thin wrapper over the native <dialog>. The browser provides the focus trap,
 * Escape handling, top-layer stacking and focus restoration; we add backdrop
 * click-to-close and body scroll locking.
 */
const props = defineProps<{
  open: boolean;
  label: string;
  size?: 'sm' | 'md' | 'lg';
}>();
const emit = defineEmits<{ close: [] }>();

const el = ref<HTMLDialogElement | null>(null);

function sync(open: boolean) {
  const dialog = el.value;
  if (!dialog) return;
  if (open && !dialog.open) dialog.showModal();
  if (!open && dialog.open) dialog.close();
  document.documentElement.style.overflow = open ? 'hidden' : '';
}

watch(() => props.open, sync, { flush: 'post' });
onMounted(() => props.open && sync(true));
onBeforeUnmount(() => {
  document.documentElement.style.overflow = '';
});

const width = computed(
  () => ({ sm: 'w-[min(94vw,28rem)]', md: 'w-[min(94vw,40rem)]', lg: 'w-[min(94vw,52rem)]' })[props.size ?? 'md'],
);
</script>

<template>
  <dialog
    ref="el"
    :aria-label="label"
    :class="[
      width,
      'pop m-auto max-h-[90dvh] overflow-hidden rounded-3xl border border-line bg-paper p-0 text-ink shadow-pop',
      'max-sm:mb-0 max-sm:w-full max-sm:max-w-full max-sm:rounded-b-none',
    ]"
    @cancel.prevent="emit('close')"
    @close="emit('close')"
    @click="(e) => e.target === el && emit('close')"
  >
    <div v-if="open" class="flex max-h-[90dvh] flex-col">
      <slot />
    </div>
  </dialog>
</template>
