<script setup lang="ts">
const { toasts, dismiss } = useToast();
</script>

<template>
  <div
    class="pointer-events-none fixed inset-x-0 bottom-20 z-[60] flex flex-col items-center gap-2 px-4 md:bottom-6"
    role="status"
    aria-live="polite"
  >
    <div
      v-for="t in toasts"
      :key="t.id"
      class="pop pointer-events-auto flex items-center gap-3 rounded-full border border-white/10 bg-ink py-2 pr-2 pl-4 text-sm text-white shadow-pop"
    >
      <AppIcon
        :name="t.tone === 'error' ? 'info' : 'check'"
        :class="t.tone === 'error' ? 'text-tomato-soft' : 'text-butter'"
      />
      <span>{{ t.message }}</span>
      <button class="icon-btn size-7 text-white/70 hover:bg-white/10 hover:text-white" aria-label="Dismiss" @click="dismiss(t.id)">
        <AppIcon name="x" />
      </button>
    </div>
  </div>
</template>
