<script lang="ts" setup>
definePageMeta({ middleware: "auth" });

interface ReviewOption {
  id: string;
  text: string;
}

interface ReviewItem {
  questionText: string;
  options: ReviewOption[];
  selectedOptionId: string;
  correctOptionId: string;
  isCorrect: boolean;
  explanation: string;
}

const route = useRoute();
const config = useRuntimeConfig();
const apiUrl = config.public.apiUrl as string;
const sessionId = route.params.sessionId as string;

const { data: reviews, pending, error } = useFetch<ReviewItem[]>(
  `${apiUrl}/api/quiz/${sessionId}/review`,
  { credentials: "include" },
);

const optionVariant = (
  item: ReviewItem,
  optionId: string,
): "soft" | "outline" => {
  if (optionId === item.correctOptionId) return "soft";
  if (optionId === item.selectedOptionId && !item.isCorrect) return "soft";
  return "outline";
};

const optionColor = (
  item: ReviewItem,
  optionId: string,
): "success" | "error" | "neutral" => {
  if (optionId === item.correctOptionId) return "success";
  if (optionId === item.selectedOptionId && !item.isCorrect) return "error";
  return "neutral";
};
</script>

<template>
  <div class="mx-auto max-w-2xl p-6">
    <div class="mb-6 flex items-center gap-4">
      <UButton
        :to="`/quiz/${sessionId}/result`"
        color="neutral"
        variant="ghost"
        leading-icon="i-heroicons-arrow-left"
        size="sm"
      >
        Sonuçlara Dön
      </UButton>
      <h1 class="text-xl font-semibold">Cevap İnceleme</h1>
    </div>

    <div v-if="pending" class="flex flex-col gap-4">
      <USkeleton v-for="i in 5" :key="i" class="h-40 rounded-xl" />
    </div>

    <div v-else-if="error" class="text-center text-red-400">
      İnceleme yüklenemedi.
    </div>

    <div v-else class="flex flex-col gap-6">
      <UCard
        v-for="(item, idx) in reviews"
        :key="idx"
      >
        <template #header>
          <div class="flex items-start gap-3">
            <UBadge :color="item.isCorrect ? 'success' : 'error'" variant="soft">
              {{ idx + 1 }}
            </UBadge>
            <p class="text-sm font-medium leading-relaxed">{{ item.questionText }}</p>
          </div>
        </template>

        <div class="flex flex-col gap-2">
          <UButton
            v-for="option in item.options"
            :key="option.id"
            block
            size="sm"
            :color="optionColor(item, option.id)"
            :variant="optionVariant(item, option.id)"
            disabled
            class="justify-start text-left"
          >
            {{ option.text }}
          </UButton>
        </div>

        <template #footer>
          <p class="text-sm text-gray-400">{{ item.explanation }}</p>
        </template>
      </UCard>
    </div>
  </div>
</template>
