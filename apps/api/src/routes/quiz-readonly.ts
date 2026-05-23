import { Hono } from "hono";
import { eq, and, sql } from "drizzle-orm";
import type { Bindings, Variables } from "../types";
import { createDb } from "../db/client";
import { question, option, quizSession, quizAnswer } from "../db/schema";

export const quizReadonlyRouter = new Hono<{
  Bindings: Bindings;
  Variables: Variables;
}>();

quizReadonlyRouter.get("/history", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: "Unauthorized" }, 401);

  const db = createDb(c.env.DB);
  const sessions = await db
    .select({
      sessionId: quizSession.id,
      categoryId: quizSession.categoryId,
      difficulty: quizSession.difficulty,
      score: quizSession.score,
      total: quizSession.questionCount,
      xpEarned: quizSession.xpEarned,
      completedAt: quizSession.completedAt,
    })
    .from(quizSession)
    .where(
      and(
        eq(quizSession.userId, user.id),
        sql`${quizSession.completedAt} IS NOT NULL`
      )
    )
    .orderBy(sql`${quizSession.completedAt} DESC`)
    .all();

  return c.json({ success: true, data: sessions });
});

quizReadonlyRouter.get("/:sessionId/review", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: "Unauthorized" }, 401);

  const sessionId = c.req.param("sessionId");
  const db = createDb(c.env.DB);

  const sess = await db.query.quizSession.findFirst({
    where: eq(quizSession.id, sessionId),
  });
  if (!sess) return c.json({ error: "Session not found" }, 404);
  if (sess.userId !== user.id) return c.json({ error: "Forbidden" }, 403);

  const answers = await db
    .select()
    .from(quizAnswer)
    .where(eq(quizAnswer.sessionId, sessionId))
    .all();

  const reviewItems = await Promise.all(
    answers.map(async (ans) => {
      const q = await db.query.question.findFirst({
        where: eq(question.id, ans.questionId),
      });
      const opts = await db
        .select()
        .from(option)
        .where(eq(option.questionId, ans.questionId))
        .all();
      const correctOpt = opts.find((o) => o.isCorrect);

      return {
        questionId: ans.questionId,
        text: q?.text ?? null,
        explanation: q?.explanation ?? null,
        selectedOptionId: ans.selectedOptionId,
        correctOptionId: correctOpt?.id ?? null,
        isCorrect: ans.isCorrect,
        options: opts.map((o) => ({ id: o.id, text: o.text })),
      };
    })
  );

  return c.json({ success: true, data: reviewItems });
});
