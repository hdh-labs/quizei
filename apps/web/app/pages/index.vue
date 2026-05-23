<script lang="ts" setup>
const { isAuthenticated, user, signInWithGoogle } = useAuth();
const { profile, fetchProfile } = useUserProfile();

onMounted(async () => {
  if (isAuthenticated.value) {
    await fetchProfile();
  }
});
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
    <div class="text-center">
      <h1 class="text-4xl font-bold tracking-tight">AI Terminolojisi Öğren</h1>
      <p class="mt-3 text-gray-400">Quiz'lerle AI kavramlarını pekiştir, XP kazan ve seviye atla.</p>
    </div>

    <template v-if="!isAuthenticated">
      <UButton
        size="lg"
        color="neutral"
        variant="outline"
        leading-icon="i-simple-icons-google"
        @click="signInWithGoogle"
      >
        Google ile Giriş Yap
      </UButton>
    </template>

    <template v-else>
      <UCard class="w-full max-w-sm">
        <template #header>
          <p class="font-medium">Hoşgeldin, {{ user?.name }}</p>
        </template>

        <div class="flex items-center justify-between text-sm">
          <span class="text-gray-400">Seviye</span>
          <UBadge color="primary" variant="soft">{{ profile?.level ?? "—" }}</UBadge>
        </div>
        <div class="mt-2 flex items-center justify-between text-sm">
          <span class="text-gray-400">Toplam XP</span>
          <span class="font-semibold">{{ profile?.xp ?? 0 }}</span>
        </div>

        <template #footer>
          <div class="flex gap-3">
            <UButton class="flex-1" to="/quiz">Quiz Başlat</UButton>
            <UButton class="flex-1" color="neutral" variant="outline" to="/history">
              Geçmişim
            </UButton>
          </div>
        </template>
      </UCard>
    </template>
  </div>
</template>
