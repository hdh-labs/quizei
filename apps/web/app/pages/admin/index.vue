<script lang="ts" setup>
definePageMeta({ middleware: ["auth", "admin"] });

interface AdminCategory {
  id: string;
}

interface AdminQuestion {
  id: string;
}

const config = useRuntimeConfig();
const apiUrl = config.public.apiUrl as string;

const { data: categories, pending: catPending } = useFetch<AdminCategory[]>(
  `${apiUrl}/api/admin/categories`,
  { credentials: "include" },
);

const { data: questions, pending: qPending } = useFetch<AdminQuestion[]>(
  `${apiUrl}/api/admin/questions`,
  { credentials: "include" },
);
</script>

<template>
  <div class="mx-auto max-w-4xl p-6">
    <h1 class="mb-6 text-xl font-semibold">Admin Paneli</h1>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <UCard>
        <template #header>
          <div class="flex items-center justify-between">
            <h2 class="font-medium">Kategoriler</h2>
            <UButton to="/admin/categories" color="neutral" variant="ghost" size="xs">
              Yönet
            </UButton>
          </div>
        </template>
        <div v-if="catPending" class="flex justify-center py-4">
          <UIcon name="i-heroicons-arrow-path" class="animate-spin text-2xl text-gray-400" />
        </div>
        <p v-else class="text-3xl font-bold">{{ categories?.length ?? 0 }}</p>
      </UCard>

      <UCard>
        <template #header>
          <div class="flex items-center justify-between">
            <h2 class="font-medium">Sorular</h2>
            <UButton to="/admin/questions" color="neutral" variant="ghost" size="xs">
              Yönet
            </UButton>
          </div>
        </template>
        <div v-if="qPending" class="flex justify-center py-4">
          <UIcon name="i-heroicons-arrow-path" class="animate-spin text-2xl text-gray-400" />
        </div>
        <p v-else class="text-3xl font-bold">{{ questions?.length ?? 0 }}</p>
      </UCard>
    </div>
  </div>
</template>
