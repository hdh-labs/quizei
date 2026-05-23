import type { DrizzleD1Database } from "drizzle-orm/d1";
import type * as schema from "./db/schema";

export type Bindings = {
  readonly DB: D1Database;
  readonly BUCKET: R2Bucket;
  readonly ENVIRONMENT: string;
  readonly CORS_ORIGIN: string;
  readonly BETTER_AUTH_SECRET: string;
  readonly GOOGLE_CLIENT_ID: string;
  readonly GOOGLE_CLIENT_SECRET: string;
};

export type DrizzleClient = DrizzleD1Database<typeof schema>;

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  image?: string | null;
};

export type AuthSession = {
  id: string;
  userId: string;
  expiresAt: Date;
};

export type Variables = {
  user: AuthUser | null;
  session: AuthSession | null;
};
