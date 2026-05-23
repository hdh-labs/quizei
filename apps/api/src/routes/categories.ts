import { Hono } from "hono";
import { eq } from "drizzle-orm";
import type { Bindings, Variables } from "../types";
import { createDb } from "../db/client";
import { category } from "../db/schema";
import { createAdminMiddleware } from "../middleware/admin";

type CategoryBody = {
  name: string;
  slug: string;
  description?: string;
};

function validateCategoryBody(body: unknown): body is CategoryBody {
  if (typeof body !== "object" || body === null) return false;
  const b = body as Record<string, unknown>;
  return typeof b.name === "string" && typeof b.slug === "string";
}

export const categoriesRouter = new Hono<{
  Bindings: Bindings;
  Variables: Variables;
}>();

categoriesRouter.get("/", async (c) => {
  const db = createDb(c.env.DB);
  const categories = await db.select().from(category).all();
  return c.json({ success: true, data: categories });
});

const adminRouter = new Hono<{ Bindings: Bindings; Variables: Variables }>();
adminRouter.use("*", createAdminMiddleware());

adminRouter.post("/", async (c) => {
  const body = await c.req.json<unknown>();
  if (!validateCategoryBody(body)) {
    return c.json({ error: "Invalid body: name and slug required" }, 400);
  }

  const db = createDb(c.env.DB);
  const id = crypto.randomUUID();
  const now = new Date();

  await db.insert(category).values({
    id,
    name: body.name,
    slug: body.slug,
    description: body.description ?? null,
    createdAt: now,
  });

  const created = await db.query.category.findFirst({
    where: eq(category.id, id),
  });

  return c.json({ success: true, data: created }, 201);
});

adminRouter.put("/:id", async (c) => {
  const id = c.req.param("id");
  const body = await c.req.json<unknown>();
  if (!validateCategoryBody(body)) {
    return c.json({ error: "Invalid body: name and slug required" }, 400);
  }

  const db = createDb(c.env.DB);
  await db
    .update(category)
    .set({
      name: body.name,
      slug: body.slug,
      description: body.description ?? null,
    })
    .where(eq(category.id, id));

  const updated = await db.query.category.findFirst({
    where: eq(category.id, id),
  });

  if (!updated) return c.json({ error: "Not found" }, 404);
  return c.json({ success: true, data: updated });
});

adminRouter.delete("/:id", async (c) => {
  const id = c.req.param("id");
  const db = createDb(c.env.DB);

  const existing = await db.query.category.findFirst({
    where: eq(category.id, id),
  });
  if (!existing) return c.json({ error: "Not found" }, 404);

  await db.delete(category).where(eq(category.id, id));
  return c.json({ success: true });
});

export { adminRouter as categoryAdminRouter };
