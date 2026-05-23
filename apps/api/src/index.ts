import { Hono } from "hono";
import type { Bindings, Variables } from "./types";
import { createCorsMiddleware } from "./middleware/cors";
import { createSessionMiddleware } from "./middleware/session";
import { healthRouter } from "./routes/health";
import { storageRouter } from "./routes/storage";
import { categoriesRouter, categoryAdminRouter } from "./routes/categories";
import { questionsAdminRouter } from "./routes/questions";
import { quizRouter } from "./routes/quiz";
import { quizReadonlyRouter } from "./routes/quiz-readonly";
import { profileRouter } from "./routes/profile";
import { createAuth } from "./auth";

const app = new Hono<{ Bindings: Bindings; Variables: Variables }>();

app.use("*", createCorsMiddleware());
app.use("/api/*", createSessionMiddleware());

app.on(["GET", "POST"], "/api/auth/*", (c) => {
  const auth = createAuth(c.env);
  return auth.handler(c.req.raw);
});

app.route("/api/health", healthRouter);
app.route("/api/storage", storageRouter);
app.route("/api/categories", categoriesRouter);
app.route("/api/admin/categories", categoryAdminRouter);
app.route("/api/admin/questions", questionsAdminRouter);
app.route("/api/quiz", quizRouter);
app.route("/api/quiz", quizReadonlyRouter);
app.route("/api/user/profile", profileRouter);

export default app;
