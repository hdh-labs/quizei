<script lang="ts" setup>
import type { StartQuizConfig } from "~/composables/useQuiz";

definePageMeta({ middleware: "auth" });

interface Category {
  id: string;
  name: string;
  slug: string;
}

const DIFFICULTY_OPTIONS = [
  { label: "Başlangıç", value: "Beginner" },
  { label: "Orta", value: "Intermediate" },
  { label: "Uzman", value: "Expert" },
] as const;

const COUNT_OPTIONS = [
  { label: "10 Soru", value: 10 },
  { label: "20 Soru", value: 20 },
  { label: "30 Soru", value: 30 },
] as const;

const config = useRuntimeConfig();
const apiUrl = config.public.apiUrl as string;
const { startQuiz } = useQuiz();

const { data: categories, pending: loadingCategories } = useFetch<Category[]>(
  `${apiUrl}/api/categories`,
  { credentials: "include" },
);

const selectedCategoryId = ref<string | undefined>(undefined);
const selectedDifficulty = ref<"Beginner" | "Intermediate" | "Expert">("Beginner");
const selectedCount = ref<10 | 20 | 30>(10);
const starting = ref(false);

const categoryOptions = computed(() => [
  { label: "Tümü", value: undefined },
  ...(categories.value ?? []).map((c) => ({ label: c.name, value: c.id })),
]);

async function handleStart(): Promise<void> {
  starting.value = true;
  try {
    const quizConfig: StartQuizConfig = {
      categoryId: selectedCategoryId.value,
      difficulty: selectedDifficulty.value,
      questionCount: selectedCount.value,
    };
    const sessionId = await startQuiz(quizConfig);
    await navigateTo(`/quiz/${sessionId}`);
  } finally {
    starting.value = false;
  }
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center p-4">
    <UCard class="w-full max-w-md">
      <template #header>
        <h1 class="text-xl font-semibold">Quiz Yapılandır</h1>
      </template>

      <div class="flex flex-col gap-5">
        <div>
          <label class="mb-1 block text-sm text-gray-400">Kategori</label>
          <USelect
            v-model="selectedCategoryId"
            :options="categoryOptions"
            :loading="loadingCategories"
            
            
            placeholder="Tümü"
          />
        </div>

        <div>
          <label class="mb-1 block text-sm text-gray-400">Zorluk</label>
          <USelect
            v-model="selectedDifficulty"
            :options="DIFFICULTY_OPTIONS"
            
            
          />
        </div>

        <div>
          <label class="mb-1 block text-sm text-gray-400">Soru Sayısı</label>
          <USelect
            v-model="selectedCount"
            :options="COUNT_OPTIONS"
            
            
          />
        </div>
      </div>

      <template #footer>
        <UButton
          block
          :loading="starting"
          @click="handleStart"
        >
          Başla
        </UButton>
      </template>
    </UCard>
  </div>
</template>
