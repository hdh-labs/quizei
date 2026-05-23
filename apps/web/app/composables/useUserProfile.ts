export interface UserProfileData {
  xp: number;
  level: string;
  role: "user" | "admin";
}

interface XpThreshold {
  label: string;
  min: number;
  max: number;
}

export const XP_THRESHOLDS: XpThreshold[] = [
  { label: "Novice", min: 0, max: 100 },
  { label: "Beginner", min: 101, max: 300 },
  { label: "Intermediate", min: 301, max: 700 },
  { label: "Advanced", min: 701, max: 1500 },
  { label: "Expert", min: 1501, max: Infinity },
];

export function getLevelProgress(xp: number): {
  label: string;
  current: number;
  max: number;
  percentage: number;
} {
  const tier: XpThreshold =
    XP_THRESHOLDS.find((t) => xp >= t.min && xp <= t.max) ??
    (XP_THRESHOLDS[XP_THRESHOLDS.length - 1] as XpThreshold);

  if (!isFinite(tier.max)) {
    return { label: tier.label, current: xp - tier.min, max: 0, percentage: 100 };
  }

  const range = tier.max - tier.min;
  const current = xp - tier.min;
  return {
    label: tier.label,
    current,
    max: range,
    percentage: Math.min(100, Math.round((current / range) * 100)),
  };
}

const profile = ref<UserProfileData | null>(null);
const pending = ref(false);

export function useUserProfile() {
  const config = useRuntimeConfig();
  const apiUrl = config.public.apiUrl as string;

  const isAdmin = computed(() => profile.value?.role === "admin");

  async function fetchProfile(): Promise<void> {
    pending.value = true;
    try {
      profile.value = await $fetch<UserProfileData>(
        `${apiUrl}/api/user/profile`,
        { credentials: "include" },
      );
    } finally {
      pending.value = false;
    }
  }

  return {
    profile: readonly(profile),
    pending: readonly(pending),
    isAdmin,
    fetchProfile,
  };
}
