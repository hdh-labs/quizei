import { Hono } from "hono";
import { eq } from "drizzle-orm";
import type { Bindings, Variables } from "../types";
import { createDb } from "../db/client";
import { userProfile } from "../db/schema";
import { getLevel } from "../lib/xp";

export const profileRouter = new Hono<{
  Bindings: Bindings;
  Variables: Variables;
}>();

profileRouter.get("/", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: "Unauthorized" }, 401);

  const db = createDb(c.env.DB);
  const profile = await db.query.userProfile.findFirst({
    where: eq(userProfile.userId, user.id),
  });

  const xp = profile?.xp ?? 0;
  const role = profile?.role ?? "user";

  return c.json({
    success: true,
    data: {
      userId: user.id,
      xp,
      role,
      level: getLevel(xp),
    },
  });
});
