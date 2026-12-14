<script setup lang="ts">
import { DIET_LABELS } from '~~/data/recipes';

useSeoMeta({
  title: 'Assistant',
  description: 'Ask Pilot for meal ideas that fit your goals, diet, time and budget. Every suggestion is a real recipe you can plan and shop for.',
});

const route = useRoute();
const router = useRouter();
const chat = useAssistant();
const history = useHistory();
const { profile, openDialog } = useProfile();
const ready = useAppReady();

const input = ref('');
const scroller = ref<HTMLElement | null>(null);
const field = ref<HTMLTextAreaElement | null>(null);

async function ask(text: string) {
  if (!text.trim()) return;
  input.value = '';
  await chat.send(text);
}

function submit() {
  void ask(input.value);
}

function scrollDown() {
  nextTick(() => scroller.value?.lastElementChild?.scrollIntoView({ behavior: 'smooth', block: 'end' }));
}
watch(() => [chat.messages.value.length, chat.loading.value], scrollDown);

onMounted(() => {
  const q = route.query.q;
  if (typeof q === 'string' && q.trim()) {
    void ask(q);
    router.replace({ query: {} });
  } else {
    field.value?.focus({ preventScroll: true });
  }
});

const dietLine = computed(() => {
  const p = profile.value;
  return [p.diet === 'omnivore' ? 'No diet limits' : DIET_LABELS[p.diet], `${p.kcal.toLocaleString()} kcal`, `≤ ${p.maxMinutes} min`, ...p.avoid.map((a) => `no ${a}`)].join(' · ');
});
</script>

<template>
  <div class="container-page grid gap-8 py-8 sm:py-10 lg:grid-cols-[1fr_20rem]">
    <section class="flex min-w-0 flex-col">
      <header>
        <p class="eyebrow">Assistant</p>
        <h1 class="mt-1 text-4xl sm:text-5xl">Ask Pilot</h1>
        <p class="mt-2 max-w-xl text-ink-2">
          Describe what you're after: a meal type, time, budget or ingredient. Every suggestion is a real recipe you can add to your week.
        </p>
      </header>

      <div ref="scroller" class="mt-8 flex flex-1 flex-col gap-4" aria-live="polite" aria-label="Conversation">
        <div v-if="!chat.messages.value.length && !chat.loading.value" class="surface-soft p-6 sm:p-8">
          <p class="font-display text-2xl">What are we eating?</p>
          <p class="mt-1 text-sm text-ink-2">Try one of these, or type your own.</p>
          <div class="mt-5 flex flex-wrap gap-2">
            <button v-for="p in SUGGESTED_PROMPTS" :key="p" type="button" class="chip bg-white" @click="ask(p)">
              {{ p }}
            </button>
          </div>
        </div>

        <AssistantMessage v-for="m in chat.messages.value" :key="m.id" :message="m" class="scroll-mb-44" @ask="ask" />

        <div v-if="chat.loading.value" class="surface scroll-mb-44 space-y-3 p-5" role="status" aria-label="Pilot is thinking">
          <div class="skeleton h-5 w-1/3" />
          <div class="skeleton h-4 w-5/6" />
          <div class="grid gap-2.5 sm:grid-cols-2">
            <div class="skeleton h-20 !rounded-2xl" />
            <div class="skeleton h-20 !rounded-2xl" />
          </div>
        </div>

        <div v-if="chat.error.value" class="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-tomato-soft p-4 text-sm text-tomato" role="alert">
          <span class="flex items-center gap-2"><AppIcon name="info" /> {{ chat.error.value }}</span>
          <button type="button" class="btn btn-secondary btn-sm" @click="chat.retry()">Try again</button>
        </div>
      </div>

      <form class="sticky bottom-20 z-10 mt-6 md:bottom-4" @submit.prevent="submit">
        <div class="surface flex items-end gap-2 p-2 shadow-pop">
          <label class="sr-only" for="prompt">Message Pilot</label>
          <textarea
            id="prompt"
            ref="field"
            v-model="input"
            rows="1"
            maxlength="500"
            class="max-h-40 min-h-11 flex-1 resize-none bg-transparent px-3 py-2.5 text-[0.9375rem] outline-none placeholder:text-ink-3"
            placeholder="Ask for meal ideas…"
            :disabled="chat.loading.value"
            @keydown.enter.exact.prevent="submit"
          />
          <button type="submit" class="btn btn-primary size-11 !min-h-11 !p-0" :disabled="!input.trim() || chat.loading.value" aria-label="Send message">
            <AppIcon name="send" />
          </button>
        </div>
        <p class="mt-2 text-center text-[0.6875rem] text-ink-3">Pilot suggests meals; it isn't a medical or dietetic service.</p>
      </form>
    </section>

    <aside class="space-y-4 lg:sticky lg:top-24 lg:self-start" aria-label="Context">
      <div class="surface p-5">
        <div class="flex items-center justify-between">
          <h2 class="text-lg">Pilot is using</h2>
          <button type="button" class="text-sm font-semibold text-moss underline-offset-4 hover:underline" @click="openDialog">Edit</button>
        </div>
        <p class="mt-2 text-sm text-ink-2">{{ ready ? dietLine : '…' }}</p>
        <p class="mt-3 text-xs text-ink-3">Recommendations never include recipes that break your diet, allergies or cook-time limit.</p>
      </div>

      <div class="surface p-5">
        <div class="flex items-center justify-between">
          <h2 class="text-lg">Recent</h2>
          <button v-if="history.entries.value.length" type="button" class="text-sm font-semibold text-ink-3 underline-offset-4 hover:text-ink hover:underline" @click="history.clear()">Clear</button>
        </div>
        <ul v-if="ready && history.entries.value.length" class="mt-2 -mx-2">
          <li v-for="e in history.entries.value.slice(0, 8)" :key="e.id" class="group flex items-center gap-1">
            <button type="button" class="min-w-0 flex-1 rounded-lg px-2 py-2 text-left text-sm hover:bg-paper-2" @click="ask(e.query)">
              <span class="block truncate font-medium">{{ e.query }}</span>
              <span class="block truncate text-xs text-ink-3">{{ e.title }}</span>
            </button>
            <button type="button" class="icon-btn opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 max-md:opacity-100" :aria-label="`Remove “${e.query}” from recent`" @click="history.remove(e.id)">
              <AppIcon name="x" class="size-4" />
            </button>
          </li>
        </ul>
        <p v-else class="mt-2 text-sm text-ink-3">Your questions will show up here so you can ask them again.</p>
      </div>

      <button v-if="chat.messages.value.length" type="button" class="btn btn-secondary w-full" @click="chat.clear()"><AppIcon name="refresh" /> New conversation</button>
    </aside>
  </div>
</template>
