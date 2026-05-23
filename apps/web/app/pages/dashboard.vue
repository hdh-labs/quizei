<script lang="ts" setup>
definePageMeta({ middleware: "auth" });
const { user, signOut } = useAuth();
</script>

<template>
  <div class="min-h-screen p-8">
    <div class="mx-auto max-w-4xl">
      <div class="mb-8 flex items-center justify-between">
        <h1 class="text-2xl font-bold">Dashboard</h1>
        <div class="flex items-center gap-4">
          <span class="text-sm text-gray-400">{{ user?.email }}</span>
          <UButton
            color="neutral"
            variant="ghost"
            size="sm"
            @click="signOut"
          >
            Sign out
          </UButton>
        </div>
      </div>

      <UCard>
        <template #header>
          <p class="font-medium">Welcome, {{ user?.name }}</p>
        </template>
        <p class="text-gray-400 text-sm">
          Starter hazır. Şimdi <code class="text-green-400">/sc:brainstorm</code> ile ürün fikrini netleştir.
        </p>
      </UCard>
    </div>
  </div>
</template>
