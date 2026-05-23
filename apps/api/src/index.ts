import { Hono } from "hono";
import type { Bindings, Variables } from "./types";
import { createCorsMiddleware } from "./middleware/cors";
import { createSessionMiddleware } from "./middleware/session";
import { healthRouter } from "./routes/health";
import { storageRouter } from "./routes/storage";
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

export default app;
