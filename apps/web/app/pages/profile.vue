<script lang="ts" setup>
import { getLevelProgress } from "~/composables/useUserProfile";

definePageMeta({ middleware: "auth" });

interface HistoryItem {
  sessionId: string;
  score: number;
  total: number;
  completedAt: string;
}

const { user } = useAuth();
const { profile, fetchProfile } = useUserProfile();
const config = useRuntimeConfig();
const apiUrl = config.public.apiUrl as string;

const { data: history } = useFetch<HistoryItem[]>(
  `${apiUrl}/api/quiz/history`,
  { credentials: "include" },
);

onMounted(fetchProfile);

const levelProgress = computed(() =>
  profile.value ? getLevelProgress(profile.value.xp) : null,
);

const totalQuizCount = computed(() => history.value?.length ?? 0);
</script>

<template>
  <div class="mx-auto max-w-lg p-6">
    <h1 class="mb-6 text-xl font-semibold">Profil</h1>

    <UCard>
      <div class="flex items-center gap-4">
        <UAvatar
          :src="user?.image ?? undefined"
          :alt="user?.name ?? 'User'"
          size="xl"
        />
        <div>
          <p class="font-semibold">{{ user?.name }}</p>
          <p class="text-sm text-gray-400">{{ user?.email }}</p>
        </div>
      </div>

      <USeparator class="my-5" />

      <div v-if="profile && levelProgress" class="flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <span class="text-sm text-gray-400">Seviye</span>
          <UBadge color="primary" variant="soft">{{ levelProgress.label }}</UBadge>
        </div>

        <div>
          <div class="mb-1 flex justify-between text-xs text-gray-400">
            <span>{{ profile.xp }} XP</span>
            <span v-if="levelProgress.max > 0">{{ levelProgress.max }} XP</span>
            <span v-else>Maksimum Seviye</span>
          </div>
          <UProgress
            :value="levelProgress.percentage"
            :max="100"
            color="primary"
          />
        </div>

        <div class="flex items-center justify-between">
          <span class="text-sm text-gray-400">Tamamlanan Quiz</span>
          <span class="font-semibold">{{ totalQuizCount }}</span>
        </div>
      </div>

      <div v-else class="flex flex-col gap-3">
        <USkeleton class="h-5 w-full" />
        <USkeleton class="h-3 w-full" />
        <USkeleton class="h-5 w-32" />
      </div>
    </UCard>
  </div>
</template>
