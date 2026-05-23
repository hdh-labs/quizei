import { Hono } from "hono";
import { eq, and } from "drizzle-orm";
import type { Bindings, Variables } from "../types";
import { createDb } from "../db/client";
import {
  question,
  option,
  quizSession,
  quizAnswer,
  userProfile,
} from "../db/schema";
import { XP_PER_CORRECT, getLevel } from "../lib/xp";

type StartBody = { categoryId?: string; difficulty?: string; count: number };
type AnswerBody = { questionId: string; optionId: string };

function validateStartBody(b: unknown): b is StartBody {
  if (typeof b !== "object" || b === null) return false;
  const body = b as Record<string, unknown>;
  return typeof body.count === "number" && body.count > 0;
}

function validateAnswerBody(b: unknown): b is AnswerBody {
  if (typeof b !== "object" || b === null) return false;
  const body = b as Record<string, unknown>;
  return typeof body.questionId === "string" && typeof body.optionId === "string";
}

export const quizRouter = new Hono<{
  Bindings: Bindings;
  Variables: Variables;
}>();

quizRouter.post("/start", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: "Unauthorized" }, 401);

  const body = await c.req.json<unknown>();
  if (!validateStartBody(body)) return c.json({ error: "Invalid body" }, 400);

  const db = createDb(c.env.DB);
  const conditions = [];
  if (body.categoryId) conditions.push(eq(question.categoryId, body.categoryId));
  if (body.difficulty) conditions.push(eq(question.difficulty, body.difficulty));

  const allQuestions =
    conditions.length > 0
      ? await db.select().from(question).where(and(...conditions)).all()
      : await db.select().from(question).all();

  const shuffled = allQuestions.sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, body.count);

  const sessionId = crypto.randomUUID();
  await db.insert(quizSession).values({
    id: sessionId,
    userId: user.id,
    categoryId: body.categoryId ?? null,
    difficulty: body.difficulty ?? null,
    questionCount: selected.length,
    createdAt: new Date(),
  });

  const questionsWithOptions = await Promise.all(
    selected.map(async (q) => {
      const opts = await db
        .select({ id: option.id, text: option.text })
        .from(option)
        .where(eq(option.questionId, q.id))
        .all();
      return { id: q.id, text: q.text, options: opts };
    })
  );

  return c.json({ success: true, data: { sessionId, questions: questionsWithOptions } });
});

quizRouter.post("/:sessionId/answer", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: "Unauthorized" }, 401);

  const sessionId = c.req.param("sessionId");
  const body = await c.req.json<unknown>();
  if (!validateAnswerBody(body)) return c.json({ error: "Invalid body" }, 400);

  const db = createDb(c.env.DB);
  const sess = await db.query.quizSession.findFirst({
    where: eq(quizSession.id, sessionId),
  });

  if (!sess) return c.json({ error: "Session not found" }, 404);
  if (sess.userId !== user.id) return c.json({ error: "Forbidden" }, 403);

  const selectedOpt = await db.query.option.findFirst({
    where: eq(option.id, body.optionId),
  });
  if (!selectedOpt) return c.json({ error: "Option not found" }, 404);

  const correctOpt = await db.query.option.findFirst({
    where: and(eq(option.questionId, body.questionId), eq(option.isCorrect, true)),
  });

  const isCorrect = selectedOpt.isCorrect;

  await db.insert(quizAnswer).values({
    id: crypto.randomUUID(),
    sessionId,
    questionId: body.questionId,
    selectedOptionId: body.optionId,
    isCorrect,
  });

  const q = await db.query.question.findFirst({
    where: eq(question.id, body.questionId),
  });

  return c.json({
    success: true,
    data: {
      isCorrect,
      correctOptionId: correctOpt?.id ?? null,
      explanation: q?.explanation ?? null,
    },
  });
});

quizRouter.post("/:sessionId/complete", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: "Unauthorized" }, 401);

  const sessionId = c.req.param("sessionId");
  const db = createDb(c.env.DB);

  const sess = await db.query.quizSession.findFirst({
    where: eq(quizSession.id, sessionId),
  });
  if (!sess) return c.json({ error: "Session not found" }, 404);
  if (sess.userId !== user.id) return c.json({ error: "Forbidden" }, 403);
  if (sess.completedAt) return c.json({ error: "Session already completed" }, 409);

  const answers = await db
    .select()
    .from(quizAnswer)
    .where(eq(quizAnswer.sessionId, sessionId))
    .all();

  const correctCount = answers.filter((a) => a.isCorrect).length;
  const difficulty = sess.difficulty ?? "beginner";
  const xpPerCorrect = XP_PER_CORRECT[difficulty] ?? XP_PER_CORRECT.beginner;
  const xpEarned = correctCount * xpPerCorrect;

  await db
    .update(quizSession)
    .set({ score: correctCount, xpEarned, completedAt: new Date() })
    .where(eq(quizSession.id, sessionId));

  const profile = await db.query.userProfile.findFirst({
    where: eq(userProfile.userId, user.id),
  });

  const currentXp = profile?.xp ?? 0;
  const totalXp = currentXp + xpEarned;

  if (profile) {
    await db
      .update(userProfile)
      .set({ xp: totalXp, updatedAt: new Date() })
      .where(eq(userProfile.userId, user.id));
  } else {
    await db.insert(userProfile).values({
      userId: user.id,
      xp: totalXp,
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  return c.json({
    success: true,
    data: {
      score: correctCount,
      total: sess.questionCount,
      xpEarned,
      totalXp,
      level: getLevel(totalXp),
    },
  });
});

