import { Hono } from "hono";
import { eq, and } from "drizzle-orm";
import type { Bindings, Variables, DrizzleClient } from "../types";
import { createDb } from "../db/client";
import { question, option } from "../db/schema";
import { createAdminMiddleware } from "../middleware/admin";

const VALID_DIFFICULTIES = ["beginner", "intermediate", "expert"] as const;
type Difficulty = (typeof VALID_DIFFICULTIES)[number];

type OptionInput = { text: string; isCorrect: boolean };

type QuestionBody = {
  text: string;
  explanation: string;
  difficulty: Difficulty;
  categoryId?: string;
  options: OptionInput[];
};

function isDifficulty(v: unknown): v is Difficulty {
  return VALID_DIFFICULTIES.includes(v as Difficulty);
}

function validateQuestionBody(body: unknown): body is QuestionBody {
  if (typeof body !== "object" || body === null) return false;
  const b = body as Record<string, unknown>;
  if (
    typeof b.text !== "string" ||
    typeof b.explanation !== "string" ||
    !isDifficulty(b.difficulty)
  )
    return false;
  if (!Array.isArray(b.options) || b.options.length < 2) return false;
  return b.options.every(
    (o: unknown) =>
      typeof o === "object" &&
      o !== null &&
      typeof (o as Record<string, unknown>).text === "string" &&
      typeof (o as Record<string, unknown>).isCorrect === "boolean"
  );
}

async function insertOptions(
  db: DrizzleClient,
  questionId: string,
  options: OptionInput[]
) {
  for (const opt of options) {
    await db.insert(option).values({
      id: crypto.randomUUID(),
      questionId,
      text: opt.text,
      isCorrect: opt.isCorrect,
    });
  }
}

export const questionsAdminRouter = new Hono<{
  Bindings: Bindings;
  Variables: Variables;
}>();

questionsAdminRouter.use("*", createAdminMiddleware());

questionsAdminRouter.get("/", async (c) => {
  const db = createDb(c.env.DB);
  const categoryId = c.req.query("categoryId");
  const difficulty = c.req.query("difficulty");

  const conditions = [];
  if (categoryId) conditions.push(eq(question.categoryId, categoryId));
  if (difficulty && isDifficulty(difficulty))
    conditions.push(eq(question.difficulty, difficulty));

  const rows =
    conditions.length > 0
      ? await db
          .select()
          .from(question)
          .where(and(...conditions))
          .all()
      : await db.select().from(question).all();

  return c.json({ success: true, data: rows });
});

questionsAdminRouter.post("/", async (c) => {
  const body = await c.req.json<unknown>();
  if (!validateQuestionBody(body)) {
    return c.json({ error: "Invalid body" }, 400);
  }

  const db = createDb(c.env.DB);
  const questionId = crypto.randomUUID();

  await db.insert(question).values({
    id: questionId,
    text: body.text,
    explanation: body.explanation,
    difficulty: body.difficulty,
    categoryId: body.categoryId ?? null,
    createdAt: new Date(),
  });

  await insertOptions(db, questionId, body.options);

  const createdQuestion = await db.query.question.findFirst({
    where: eq(question.id, questionId),
  });
  const createdOptions = await db
    .select()
    .from(option)
    .where(eq(option.questionId, questionId))
    .all();

  return c.json({ success: true, data: { ...createdQuestion, options: createdOptions } }, 201);
});

questionsAdminRouter.put("/:id", async (c) => {
  const id = c.req.param("id");
  const body = await c.req.json<unknown>();
  if (!validateQuestionBody(body)) {
    return c.json({ error: "Invalid body" }, 400);
  }

  const db = createDb(c.env.DB);

  const existing = await db.query.question.findFirst({
    where: eq(question.id, id),
  });
  if (!existing) return c.json({ error: "Not found" }, 404);

  await db
    .update(question)
    .set({
      text: body.text,
      explanation: body.explanation,
      difficulty: body.difficulty,
      categoryId: body.categoryId ?? null,
    })
    .where(eq(question.id, id));

  await db.delete(option).where(eq(option.questionId, id));
  await insertOptions(db, id, body.options);

  return c.json({ success: true });
});

questionsAdminRouter.delete("/:id", async (c) => {
  const id = c.req.param("id");
  const db = createDb(c.env.DB);

  const existing = await db.query.question.findFirst({
    where: eq(question.id, id),
  });
  if (!existing) return c.json({ error: "Not found" }, 404);

  await db.delete(question).where(eq(question.id, id));
  return c.json({ success: true });
});
