<script lang="ts" setup>
definePageMeta({ middleware: ["auth", "admin"] });

interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

interface CategoryForm {
  name: string;
  slug: string;
  description: string;
}

const EMPTY_FORM: CategoryForm = { name: "", slug: "", description: "" };

const config = useRuntimeConfig();
const apiUrl = config.public.apiUrl as string;

const { data: categories, refresh, pending } = useFetch<Category[]>(
  `${apiUrl}/api/admin/categories`,
  { credentials: "include" },
);

const modalOpen = ref(false);
const editTarget = ref<Category | null>(null);
const form = ref<CategoryForm>({ ...EMPTY_FORM });
const saving = ref(false);

const COLUMNS: { key: string; label: string }[] = [
  { key: "name", label: "Ad" },
  { key: "slug", label: "Slug" },
  { key: "description", label: "Açıklama" },
  { key: "actions", label: "" },
];

function openCreate(): void {
  editTarget.value = null;
  form.value = { ...EMPTY_FORM };
  modalOpen.value = true;
}

function openEdit(cat: Category): void {
  editTarget.value = cat;
  form.value = { name: cat.name, slug: cat.slug, description: cat.description ?? "" };
  modalOpen.value = true;
}

async function saveCategory(): Promise<void> {
  saving.value = true;
  try {
    if (editTarget.value) {
      await $fetch(`${apiUrl}/api/admin/categories/${editTarget.value.id}`, {
        method: "PUT",
        body: form.value,
        credentials: "include",
      });
    } else {
      await $fetch(`${apiUrl}/api/admin/categories`, {
        method: "POST",
        body: form.value,
        credentials: "include",
      });
    }
    modalOpen.value = false;
    await refresh();
  } finally {
    saving.value = false;
  }
}

async function deleteCategory(cat: Category): Promise<void> {
  if (!confirm(`"${cat.name}" silinsin mi?`)) return;
  await $fetch(`${apiUrl}/api/admin/categories/${cat.id}`, {
    method: "DELETE",
    credentials: "include",
  });
  await refresh();
}
</script>

<template>
  <div class="mx-auto max-w-4xl p-6">
    <div class="mb-6 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <UButton to="/admin" color="neutral" variant="ghost" leading-icon="i-heroicons-arrow-left" size="sm" />
        <h1 class="text-xl font-semibold">Kategoriler</h1>
      </div>
      <UButton leading-icon="i-heroicons-plus" size="sm" @click="openCreate">
        Yeni Kategori
      </UButton>
    </div>

    <div v-if="pending" class="flex flex-col gap-2">
      <USkeleton v-for="i in 4" :key="i" class="h-12 rounded-lg" />
    </div>

    <UTable v-else :rows="categories ?? []" :columns="(COLUMNS as any)">
      <template #actions-data="{ row }">
        <div class="flex gap-2 justify-end">
          <UButton
            color="neutral"
            variant="ghost"
            icon="i-heroicons-pencil-square"
            size="xs"
            @click="openEdit(row as unknown as Category)"
          />
          <UButton
            color="error"
            variant="ghost"
            icon="i-heroicons-trash"
            size="xs"
            @click="deleteCategory(row as unknown as Category)"
          />
        </div>
      </template>
    </UTable>

    <UModal v-model="modalOpen">
      <UCard>
        <template #header>
          <h2 class="font-semibold">{{ editTarget ? "Kategori Düzenle" : "Yeni Kategori" }}</h2>
        </template>

        <div class="flex flex-col gap-4">
          <UFormField label="Ad">
            <UInput v-model="form.name" placeholder="AI Temelleri" />
          </UFormField>
          <UFormField label="Slug">
            <UInput v-model="form.slug" placeholder="ai-temelleri" />
          </UFormField>
          <UFormField label="Açıklama">
            <UInput v-model="form.description" placeholder="Opsiyonel" />
          </UFormField>
        </div>

        <template #footer>
          <div class="flex justify-end gap-3">
            <UButton color="neutral" variant="ghost" @click="modalOpen = false">İptal</UButton>
            <UButton :loading="saving" @click="saveCategory">Kaydet</UButton>
          </div>
        </template>
      </UCard>
    </UModal>
  </div>
</template>
