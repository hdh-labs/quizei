export default defineNuxtRouteMiddleware(async () => {
  const { isAdmin, fetchProfile, profile } = useUserProfile();

  if (!profile.value) {
    await fetchProfile();
  }

  if (!isAdmin.value) {
    return navigateTo("/");
  }
});
