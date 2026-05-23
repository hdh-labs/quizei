export function useAuth() {
  const nuxtApp = useNuxtApp();
  const $authClient = nuxtApp.$authClient as ReturnType<
    typeof import("better-auth/vue").createAuthClient
  > | undefined;

  const session = $authClient?.useSession() ?? ref(null);

  async function signInWithGoogle() {
    if (!$authClient) return;
    await $authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
    });
  }

  async function signOut() {
    if (!$authClient) return;
    await $authClient.signOut();
    await navigateTo("/");
  }

  return {
    session,
    signInWithGoogle,
    signOut,
    user: computed(() => session.value?.data?.user ?? null),
    isAuthenticated: computed(() => !!session.value?.data),
    isPending: computed(() => session.value?.isPending ?? true),
  };
}
