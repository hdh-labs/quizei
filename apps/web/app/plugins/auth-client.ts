import { createAuthClient } from "better-auth/vue";

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig();

  const authClient = createAuthClient({
    baseURL: config.public.apiUrl as string,
    fetchOptions: {
      credentials: "include",
    },
  });

  return {
    provide: { authClient },
  };
});
