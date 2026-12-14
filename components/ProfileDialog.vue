<script setup lang="ts">
import { ALLERGEN_LABELS, DIET_LABELS, type Allergen, type Diet } from '~~/data/recipes';
import type { ActivityLevel } from '~/utils/profile';
import type { Goal, Profile } from '~/types/app';

const { profile, dialogOpen, update, closeDialog } = useProfile();
const { hasPlan } = usePlanner();
const toast = useToast();

const draft = ref<Profile>({ ...profile.value });
const estimator = reactive({
  open: false,
  sex: 'female' as 'female' | 'male',
  age: 32,
  heightCm: 170,
  weightKg: 68,
  activity: 'light' as ActivityLevel,
});

watch(dialogOpen, (open) => {
  if (open) {
    draft.value = { ...profile.value, avoid: [...profile.value.avoid] };
    estimator.open = false;
  }
});

const goals = (Object.keys(GOAL_LABELS) as Goal[]).map((value) => ({ value, label: GOAL_LABELS[value] }));
const diets = (Object.keys(DIET_LABELS) as Diet[]).map((value) => ({ value, label: DIET_LABELS[value] }));
const allergens = Object.keys(ALLERGEN_LABELS) as Allergen[];
const cookTimes = [15, 30, 45, 60];
const activities: { value: ActivityLevel; label: string }[] = [
  { value: 'sedentary', label: 'Mostly seated' },
  { value: 'light', label: 'Light (1–3 workouts)' },
  { value: 'moderate', label: 'Moderate (3–5 workouts)' },
  { value: 'active', label: 'Very active' },
];

const protein = computed(() => proteinTarget(draft.value));

function toggleAllergen(a: Allergen) {
  draft.value.avoid = draft.value.avoid.includes(a)
    ? draft.value.avoid.filter((x) => x !== a)
    : [...draft.value.avoid, a];
}

function applyEstimate() {
  draft.value.kcal = estimateKcal({ ...estimator }, draft.value.goal);
  estimator.open = false;
}

function setKcal(e: Event) {
  draft.value.kcal = clampKcal(Number((e.target as HTMLInputElement).value) || draft.value.kcal);
}

function save() {
  update(draft.value);
  closeDialog();
  toast.push(hasPlan.value ? 'Profile saved. Reshuffle your week to apply it.' : 'Profile saved');
}
</script>

<template>
  <BaseDialog :open="dialogOpen" label="Your profile" size="md" @close="closeDialog">
    <form class="flex min-h-0 flex-col" @submit.prevent="save">
      <header class="flex items-start justify-between gap-4 border-b border-line p-5">
        <div>
          <p class="eyebrow">Personalize</p>
          <h2 class="text-2xl">Your profile</h2>
          <p class="mt-1 text-sm text-ink-2">Every plan, recipe and answer respects these settings.</p>
        </div>
        <button type="button" class="icon-btn" aria-label="Close" @click="closeDialog"><AppIcon name="x" /></button>
      </header>

      <div class="min-h-0 space-y-6 overflow-y-auto p-5">
        <fieldset>
          <legend class="label">Goal</legend>
          <div class="grid grid-cols-3 gap-2">
            <button
              v-for="g in goals"
              :key="g.value"
              type="button"
              class="chip justify-center"
              :aria-pressed="draft.goal === g.value"
              @click="draft.goal = g.value"
            >
              {{ g.label }}
            </button>
          </div>
        </fieldset>

        <fieldset>
          <legend class="label">Eating style</legend>
          <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <button
              v-for="d in diets"
              :key="d.value"
              type="button"
              class="chip justify-center"
              :aria-pressed="draft.diet === d.value"
              @click="draft.diet = d.value"
            >
              {{ d.label }}
            </button>
          </div>
        </fieldset>

        <fieldset>
          <legend class="label">Avoid</legend>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="a in allergens"
              :key="a"
              type="button"
              class="chip"
              :aria-pressed="draft.avoid.includes(a)"
              @click="toggleAllergen(a)"
            >
              {{ ALLERGEN_LABELS[a] }}
            </button>
          </div>
        </fieldset>

        <div>
          <div class="flex items-end justify-between">
            <label class="label !mb-0" for="kcal">Daily calories</label>
            <p class="text-sm text-ink-2">
              <span class="font-display text-2xl text-ink">{{ draft.kcal.toLocaleString() }}</span> kcal ·
              ~{{ protein }} g protein
            </p>
          </div>
          <input
            id="kcal"
            type="range"
            :min="KCAL_MIN"
            :max="KCAL_MAX"
            step="50"
            :value="draft.kcal"
            class="mt-3 w-full accent-moss"
            @input="setKcal"
          />
          <button type="button" class="mt-1 text-sm font-semibold text-moss underline-offset-4 hover:underline" :aria-expanded="estimator.open" @click="estimator.open = !estimator.open">
            {{ estimator.open ? 'Hide estimator' : 'Not sure? Estimate it for me' }}
          </button>

          <div v-if="estimator.open" class="surface-soft mt-3 grid grid-cols-2 gap-3 p-4">
            <div>
              <label class="label" for="est-sex">Sex</label>
              <select id="est-sex" v-model="estimator.sex" class="field">
                <option value="female">Female</option>
                <option value="male">Male</option>
              </select>
            </div>
            <div>
              <label class="label" for="est-age">Age</label>
              <input id="est-age" v-model.number="estimator.age" type="number" min="16" max="90" class="field" />
            </div>
            <div>
              <label class="label" for="est-h">Height (cm)</label>
              <input id="est-h" v-model.number="estimator.heightCm" type="number" min="120" max="220" class="field" />
            </div>
            <div>
              <label class="label" for="est-w">Weight (kg)</label>
              <input id="est-w" v-model.number="estimator.weightKg" type="number" min="35" max="200" class="field" />
            </div>
            <div class="col-span-2">
              <label class="label" for="est-act">Activity</label>
              <select id="est-act" v-model="estimator.activity" class="field">
                <option v-for="a in activities" :key="a.value" :value="a.value">{{ a.label }}</option>
              </select>
            </div>
            <button type="button" class="btn btn-secondary col-span-2" @click="applyEstimate">Use estimate</button>
            <p class="col-span-2 text-xs text-ink-3">
              Mifflin–St Jeor estimate adjusted for your goal. A planning aid, not medical advice.
            </p>
          </div>
        </div>

        <div class="grid gap-6 sm:grid-cols-2">
          <div>
            <p class="label">Cooking for</p>
            <div class="flex items-center gap-3">
              <button type="button" class="icon-btn border border-line" aria-label="Fewer people" :disabled="draft.household <= 1" @click="draft.household--">
                <AppIcon name="minus" />
              </button>
              <span class="min-w-20 text-center text-sm font-semibold" aria-live="polite">
                {{ draft.household }} {{ draft.household === 1 ? 'person' : 'people' }}
              </span>
              <button type="button" class="icon-btn border border-line" aria-label="More people" :disabled="draft.household >= 8" @click="draft.household++">
                <AppIcon name="plus" />
              </button>
            </div>
          </div>
          <fieldset>
            <legend class="label">Max cook time</legend>
            <div class="grid grid-cols-4 gap-1.5">
              <button
                v-for="t in cookTimes"
                :key="t"
                type="button"
                class="chip justify-center px-0"
                :aria-pressed="draft.maxMinutes === t"
                @click="draft.maxMinutes = t"
              >
                {{ t }}m
              </button>
            </div>
          </fieldset>
        </div>
      </div>

      <footer class="flex items-center justify-end gap-2 border-t border-line p-4">
        <button type="button" class="btn btn-ghost" @click="closeDialog">Cancel</button>
        <button type="submit" class="btn btn-primary">Save profile</button>
      </footer>
    </form>
  </BaseDialog>
</template>
