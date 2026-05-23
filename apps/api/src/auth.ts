import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import type { Bindings } from "./types";
import { createDb } from "./db/client";
import * as schema from "./db/schema";

const IS_DEV_ORIGIN = (origin: string) => origin.includes("localhost");

export function createAuth(env: Bindings) {
  const db = createDb(env.DB);
  const baseURL = IS_DEV_ORIGIN(env.CORS_ORIGIN)
    ? "http://localhost:8787"
    : `https://saas-api-prod.YOUR_SUBDOMAIN.workers.dev`;

  return betterAuth({
    baseURL,
    secret: env.BETTER_AUTH_SECRET,
    database: drizzleAdapter(db, {
      provider: "sqlite",
      schema: {
        user: schema.user,
        session: schema.session,
        account: schema.account,
        verification: schema.verification,
      },
    }),
    socialProviders: {
      google: {
        clientId: env.GOOGLE_CLIENT_ID,
        clientSecret: env.GOOGLE_CLIENT_SECRET,
      },
    },
    trustedOrigins: [env.CORS_ORIGIN],
    databaseHooks: {
      user: {
        create: {
          after: async (user) => {
            const now = new Date();
            await db
              .insert(schema.userProfile)
              .values({
                userId: user.id,
                role: "user",
                xp: 0,
                createdAt: now,
                updatedAt: now,
              })
              .run();
          },
        },
      },
    },
  });
}
