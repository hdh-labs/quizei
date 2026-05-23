export default defineNuxtRouteMiddleware(() => {
  const { isAuthenticated, isPending } = useAuth();
  if (!isPending.value && !isAuthenticated.value) {
    return navigateTo("/login");
  }
});
