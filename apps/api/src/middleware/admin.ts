import type { MiddlewareHandler } from "hono";
import { eq } from "drizzle-orm";
import type { Bindings, Variables } from "../types";
import { createDb } from "../db/client";
import { userProfile } from "../db/schema";

export function createAdminMiddleware(): MiddlewareHandler<{
  Bindings: Bindings;
  Variables: Variables;
}> {
  return async (c, next) => {
    const user = c.get("user");
    if (!user) return c.json({ error: "Unauthorized" }, 401);

    const db = createDb(c.env.DB);
    const profile = await db
      .select({ role: userProfile.role })
      .from(userProfile)
      .where(eq(userProfile.userId, user.id))
      .get();

    if (profile?.role !== "admin") return c.json({ error: "Forbidden" }, 403);

    await next();
  };
}
