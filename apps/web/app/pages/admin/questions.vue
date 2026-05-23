<script lang="ts" setup>
import type { AdminQuestion } from "~/composables/useQuestionForm";

definePageMeta({ middleware: ["auth", "admin"] });

interface Category {
  id: string;
  name: string;
}

const DIFFICULTY_OPTIONS = [
  { label: "Başlangıç", value: "Beginner" },
  { label: "Orta", value: "Intermediate" },
  { label: "Uzman", value: "Expert" },
] as const;

const config = useRuntimeConfig();
const apiUrl = config.public.apiUrl as string;

const filterCategory = ref<string | undefined>(undefined);
const filterDifficulty = ref<string | undefined>(undefined);

const { data: categories } = useFetch<Category[]>(
  `${apiUrl}/api/admin/categories`,
  { credentials: "include" },
);

const queryParams = computed(() => ({
  categoryId: filterCategory.value,
  difficulty: filterDifficulty.value,
}));

const { data: questions, refresh, pending } = useFetch<AdminQuestion[]>(
  `${apiUrl}/api/admin/questions`,
  { credentials: "include", query: queryParams },
);

const { modalOpen, editTarget, form, saving, openCreate, openEdit, saveQuestion } =
  useQuestionForm(apiUrl);

const COLUMNS: { key: string; label: string }[] = [
  { key: "text", label: "Soru" },
  { key: "categoryName", label: "Kategori" },
  { key: "difficulty", label: "Zorluk" },
  { key: "actions", label: "" },
];

const categoryOptions = computed(() => [
  { label: "Tümü", value: undefined },
  ...(categories.value ?? []).map((c) => ({ label: c.name, value: c.id })),
]);

const categorySelectOptions = computed(() =>
  (categories.value ?? []).map((c) => ({ label: c.name, value: c.id })),
);

async function deleteQuestion(q: AdminQuestion): Promise<void> {
  if (!confirm("Bu soru silinsin mi?")) return;
  await $fetch(`${apiUrl}/api/admin/questions/${q.id}`, {
    method: "DELETE",
    credentials: "include",
  });
  await refresh();
}
</script>

<template>
  <div class="mx-auto max-w-5xl p-6">
    <div class="mb-6 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <UButton to="/admin" color="neutral" variant="ghost" leading-icon="i-heroicons-arrow-left" size="sm" />
        <h1 class="text-xl font-semibold">Sorular</h1>
      </div>
      <UButton leading-icon="i-heroicons-plus" size="sm" @click="openCreate">
        Yeni Soru
      </UButton>
    </div>

    <div class="mb-4 flex flex-wrap gap-3">
      <USelect
        v-model="filterCategory"
        :options="categoryOptions"
        
        
        placeholder="Kategori"
        class="w-44"
      />
      <USelect
        v-model="filterDifficulty"
        :options="[{ label: 'Tümü', value: undefined }, ...DIFFICULTY_OPTIONS]"
        
        
        placeholder="Zorluk"
        class="w-36"
      />
    </div>

    <div v-if="pending" class="flex flex-col gap-2">
      <USkeleton v-for="i in 5" :key="i" class="h-12 rounded-lg" />
    </div>

    <UTable v-else :rows="questions ?? []" :columns="(COLUMNS as any)">
      <template #text-data="{ row }">
        <span class="line-clamp-2 max-w-xs text-sm">{{ (row as unknown as AdminQuestion).text }}</span>
      </template>
      <template #difficulty-data="{ row }">
        <UBadge color="neutral" variant="soft" size="xs">{{ (row as unknown as AdminQuestion).difficulty }}</UBadge>
      </template>
      <template #actions-data="{ row }">
        <div class="flex justify-end gap-2">
          <UButton color="neutral" variant="ghost" icon="i-heroicons-pencil-square" size="xs" @click="openEdit(row as unknown as AdminQuestion)" />
          <UButton color="error" variant="ghost" icon="i-heroicons-trash" size="xs" @click="deleteQuestion(row as unknown as AdminQuestion)" />
        </div>
      </template>
    </UTable>

    <UModal v-model="modalOpen" class="max-w-2xl">
      <UCard>
        <template #header>
          <h2 class="font-semibold">{{ editTarget ? "Soru Düzenle" : "Yeni Soru" }}</h2>
        </template>

        <div class="flex flex-col gap-4">
          <UFormField label="Soru Metni">
            <UTextarea v-model="form.text" :rows="3" />
          </UFormField>
          <UFormField label="Açıklama (Explanation)">
            <UTextarea v-model="form.explanation" :rows="2" />
          </UFormField>
          <div class="grid grid-cols-2 gap-4">
            <UFormField label="Kategori">
              <USelect v-model="form.categoryId" :options="categorySelectOptions"   placeholder="Seç..." />
            </UFormField>
            <UFormField label="Zorluk">
              <USelect v-model="form.difficulty" :options="DIFFICULTY_OPTIONS"   />
            </UFormField>
          </div>
          <div class="flex flex-col gap-2">
            <p class="text-sm text-gray-400">Şıklar — Doğru olanı işaretle</p>
            <div v-for="(_, idx) in form.options" :key="idx" class="flex items-center gap-3">
              <input
                type="radio"
                :value="idx"
                :checked="form.correctOptionIndex === idx"
                class="accent-primary-500 h-4 w-4 shrink-0"
                @change="form.correctOptionIndex = idx as 0 | 1 | 2 | 3"
              />
              <UInput v-model="form.options[idx]" :placeholder="`Şık ${idx + 1}`" class="flex-1" />
            </div>
          </div>
        </div>

        <template #footer>
          <div class="flex justify-end gap-3">
            <UButton color="neutral" variant="ghost" @click="modalOpen = false">İptal</UButton>
            <UButton :loading="saving" @click="saveQuestion(refresh)">Kaydet</UButton>
          </div>
        </template>
      </UCard>
    </UModal>
  </div>
</template>
