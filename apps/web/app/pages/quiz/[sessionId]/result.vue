<script lang="ts" setup>
definePageMeta({ middleware: "auth" });

const { lastResult, clearSession } = useQuiz();
const route = useRoute();
const sessionId = route.params.sessionId as string;

if (!lastResult.value) {
  await navigateTo("/quiz");
}

const result = lastResult.value!;

function handleNewQuiz(): void {
  clearSession();
  navigateTo("/quiz");
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center p-4">
    <UCard class="w-full max-w-sm text-center">
      <template #header>
        <h1 class="text-xl font-semibold">Quiz Tamamlandı</h1>
      </template>

      <div class="flex flex-col items-center gap-4 py-2">
        <p class="text-4xl font-bold">
          {{ result.score }}
          <span class="text-gray-400 text-2xl">/ {{ result.total }}</span>
        </p>
        <p class="text-gray-400 text-sm">Doğru Cevap</p>

        <USeparator />

        <div class="flex items-center gap-2">
          <UBadge color="warning" variant="soft" size="lg">
            +{{ result.xpEarned }} XP
          </UBadge>
          <span class="text-sm text-gray-400">kazandın</span>
        </div>

        <div class="text-sm text-gray-400">
          Toplam XP: <span class="font-semibold text-white">{{ result.totalXp }}</span>
          &nbsp;·&nbsp;
          Seviye: <span class="font-semibold text-white">{{ result.level }}</span>
        </div>
      </div>

      <template #footer>
        <div class="flex gap-3">
          <UButton class="flex-1" :to="`/quiz/${sessionId}/review`" color="neutral" variant="outline">
            Cevapları İncele
          </UButton>
          <UButton class="flex-1" @click="handleNewQuiz">Yeni Quiz</UButton>
        </div>
      </template>
    </UCard>
  </div>
</template>
