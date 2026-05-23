<script lang="ts" setup>
import type { AnswerResult } from "~/composables/useQuiz";

definePageMeta({ middleware: "auth" });

const route = useRoute();
const { session, currentQuestion, isLastQuestion, progress, submitAnswer, completeQuiz, nextQuestion } =
  useQuiz();

const answerResult = ref<AnswerResult | null>(null);
const submitting = ref(false);
const completing = ref(false);

const sessionId = route.params.sessionId as string;

if (!session.value || session.value.sessionId !== sessionId) {
  await navigateTo("/quiz");
}

const optionColor = (optionId: string): "success" | "error" | "neutral" => {
  if (!answerResult.value) return "neutral";
  if (optionId === answerResult.value.correctOptionId) return "success";
  if (
    optionId === session.value?.answers[currentQuestion.value?.id ?? ""] &&
    !answerResult.value.isCorrect
  ) {
    return "error";
  }
  return "neutral";
};

async function handleAnswer(optionId: string): Promise<void> {
  if (answerResult.value || submitting.value) return;
  submitting.value = true;
  try {
    answerResult.value = await submitAnswer(optionId);
  } finally {
    submitting.value = false;
  }
}

async function handleNext(): Promise<void> {
  if (isLastQuestion.value) {
    completing.value = true;
    try {
      await completeQuiz();
      await navigateTo(`/quiz/${sessionId}/result`);
    } finally {
      completing.value = false;
    }
    return;
  }
  answerResult.value = null;
  nextQuestion();
}
</script>

<template>
  <div class="mx-auto flex min-h-screen max-w-2xl flex-col gap-6 p-6">
    <div class="flex items-center justify-between">
      <UButton to="/quiz" color="neutral" variant="ghost" leading-icon="i-heroicons-arrow-left" size="sm">
        Çık
      </UButton>
      <span class="text-sm text-gray-400">
        {{ progress.current }} / {{ progress.total }}
      </span>
    </div>

    <UProgress :value="progress.current" :max="progress.total" />

    <UCard v-if="currentQuestion">
      <template #header>
        <p class="text-base font-medium leading-relaxed">{{ currentQuestion.text }}</p>
      </template>

      <div class="flex flex-col gap-3">
        <UButton
          v-for="option in currentQuestion.options"
          :key="option.id"
          block
          :color="optionColor(option.id)"
          :variant="answerResult ? 'soft' : 'outline'"
          :disabled="!!answerResult || submitting"
          class="justify-start text-left"
          @click="handleAnswer(option.id)"
        >
          {{ option.text }}
        </UButton>
      </div>

      <template v-if="answerResult" #footer>
        <div class="flex flex-col gap-4">
          <div
            class="rounded-lg p-3 text-sm"
            :class="answerResult.isCorrect ? 'bg-success/10 text-success' : 'bg-error/10 text-error'"
          >
            <p class="font-semibold mb-1">{{ answerResult.isCorrect ? "Doğru!" : "Yanlış" }}</p>
            <p class="text-gray-300">{{ answerResult.explanation }}</p>
          </div>

          <UButton
            block
            :loading="completing"
            @click="handleNext"
          >
            {{ isLastQuestion ? "Sonuçları Gör" : "Sonraki Soru" }}
          </UButton>
        </div>
      </template>
    </UCard>
  </div>
</template>
