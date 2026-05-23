<script lang="ts" setup>
const { signInWithGoogle, isAuthenticated } = useAuth();

watchEffect(() => {
  if (isAuthenticated.value) navigateTo("/dashboard");
});
</script>

<template>
  <div class="flex min-h-screen items-center justify-center p-4">
    <UCard class="w-full max-w-sm">
      <template #header>
        <h1 class="text-xl font-semibold">Sign in</h1>
      </template>
      <UButton
        block
        color="neutral"
        variant="outline"
        leading-icon="i-simple-icons-google"
        @click="signInWithGoogle"
      >
        Continue with Google
      </UButton>
    </UCard>
  </div>
</template>
