<script lang="ts" setup>
const { isAuthenticated } = useAuth();

watchEffect(() => {
  if (isAuthenticated.value) navigateTo("/dashboard");
});
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
    <div class="text-center">
      <h1 class="text-4xl font-bold tracking-tight">SaaS Starter</h1>
      <p class="mt-3 text-gray-400">Cloudflare · Hono · Nuxt 4 · Better Auth</p>
    </div>
    <UButton size="lg" to="/login">Get Started</UButton>
  </div>
</template>
