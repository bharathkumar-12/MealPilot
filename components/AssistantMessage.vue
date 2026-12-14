<script setup lang="ts">
import { RECIPES_BY_ID } from '~~/data/recipes';
import type { ChatMessage } from '~/types/app';

const props = defineProps<{ message: ChatMessage }>();
const emit = defineEmits<{ ask: [text: string] }>();

const router = useRouter();
const planner = usePlanner();
const toast = useToast();

const r = computed(() => props.message.response);
const recipes = computed(() => (r.value?.recipeIds ?? []).map((id) => RECIPES_BY_ID[id]).filter((x) => !!x));

function runAction() {
  const action = r.value?.action;
  if (!action) return;
  if (action.type === 'generate_week') {
    planner.generate();
    router.push('/planner');
  } else {
    if (!planner.hasPlan.value) toast.push('Plan a few meals first and your list will appear', 'info');
    router.push(planner.hasPlan.value ? '/groceries' : '/planner');
  }
}
</script>

<template>
  <div v-if="message.role === 'user'" class="flex justify-end">
    <p class="pop max-w-[85%] rounded-3xl rounded-br-lg bg-ink px-5 py-3 text-[0.9375rem] text-white">{{ message.content }}</p>
  </div>

  <article v-else-if="r" class="pop surface space-y-5 p-5 sm:p-6">
    <header class="flex items-start gap-3">
      <span class="grid size-9 shrink-0 place-items-center rounded-full bg-moss text-white"><AppIcon name="sparkles" /></span>
      <div class="min-w-0">
        <h2 class="text-xl leading-tight">{{ r.title }}</h2>
        <p class="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-2">{{ r.summary }}</p>
      </div>
    </header>

    <dl v-if="r.insights?.length" class="grid grid-cols-2 gap-2 sm:grid-cols-4">
      <div v-for="i in r.insights" :key="i.label" class="surface-soft px-3 py-2.5">
        <dt class="text-[0.6875rem] font-semibold tracking-wide text-ink-3 uppercase">{{ i.label }}</dt>
        <dd class="mt-0.5 font-display text-lg tabular-nums">{{ i.value }}</dd>
      </div>
    </dl>

    <ul v-if="recipes.length" class="grid gap-2.5 sm:grid-cols-2">
      <li v-for="rec in recipes" :key="rec!.id"><RecipeCard :recipe="rec!" layout="row" /></li>
    </ul>

    <details v-if="r.explanation" class="group rounded-xl bg-paper-2 px-4 py-3 text-sm">
      <summary class="flex cursor-pointer list-none items-center justify-between font-semibold text-ink-2">
        {{ recipes.length ? 'Why these?' : 'More detail' }}
        <AppIcon name="chevron-down" class="transition group-open:rotate-180" />
      </summary>
      <p class="mt-2 leading-relaxed text-ink-2">{{ r.explanation }}</p>
    </details>

    <button v-if="r.action" type="button" class="btn btn-primary" @click="runAction">
      {{ r.action.label }} <AppIcon name="arrow-right" />
    </button>

    <div v-if="r.followUp?.length" class="flex flex-wrap gap-2 border-t border-dashed border-line pt-4">
      <button v-for="f in r.followUp" :key="f" type="button" class="chip" @click="emit('ask', f)">{{ f }}</button>
    </div>

    <p class="text-[0.6875rem] text-ink-3">
      {{ message.source === 'openai' ? 'Answered with OpenAI, grounded in the MealPilot recipe catalog.' : 'Answered by the built-in assistant, using only recipes in the catalog.' }}
    </p>
  </article>
</template>
