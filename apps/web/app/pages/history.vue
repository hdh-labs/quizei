<script lang="ts" setup>
definePageMeta({ middleware: "auth" });

interface HistoryItem {
  sessionId: string;
  categoryName: string;
  difficulty: string;
  score: number;
  total: number;
  completedAt: string;
}

const config = useRuntimeConfig();
const apiUrl = config.public.apiUrl as string;

const { data: history, pending, error } = useFetch<HistoryItem[]>(
  `${apiUrl}/api/quiz/history`,
  { credentials: "include" },
);

const COLUMNS: { key: string; label: string }[] = [
  { key: "completedAt", label: "Tarih" },
  { key: "categoryName", label: "Kategori" },
  { key: "difficulty", label: "Zorluk" },
  { key: "score", label: "Skor" },
];

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("tr-TR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
</script>

<template>
  <div class="mx-auto max-w-4xl p-6">
    <div class="mb-6 flex items-center justify-between">
      <h1 class="text-xl font-semibold">Quiz Geçmişi</h1>
      <UButton to="/quiz" size="sm">Yeni Quiz</UButton>
    </div>

    <div v-if="pending" class="flex flex-col gap-2">
      <USkeleton v-for="i in 6" :key="i" class="h-12 rounded-lg" />
    </div>

    <div v-else-if="error" class="text-center text-red-400">
      Geçmiş yüklenemedi.
    </div>

    <div v-else-if="!history?.length" class="text-center text-gray-400 py-12">
      Henüz tamamlanmış quiz yok.
    </div>

    <UTable
      v-else
      :rows="history"
      :columns="(COLUMNS as any)"
      @select="(row: unknown) => navigateTo(`/quiz/${(row as HistoryItem).sessionId}/review`)"
    >
      <template #completedAt-data="{ row }">
        {{ formatDate((row as unknown as HistoryItem).completedAt) }}
      </template>
      <template #difficulty-data="{ row }">
        <UBadge color="neutral" variant="soft" size="xs">{{ (row as unknown as HistoryItem).difficulty }}</UBadge>
      </template>
      <template #score-data="{ row }">
        <span class="font-semibold">{{ (row as unknown as HistoryItem).score }}</span>
        <span class="text-gray-400"> / {{ (row as unknown as HistoryItem).total }}</span>
      </template>
    </UTable>
  </div>
</template>
