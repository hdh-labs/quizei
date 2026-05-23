export function useAuth() {
  const { $authClient } = useNuxtApp();
  const session = $authClient.useSession();

  async function signInWithGoogle() {
    await $authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
    });
  }

  async function signOut() {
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
