import { Hono } from "hono";
import type { Bindings, Variables } from "../types";

export const healthRouter = new Hono<{
  Bindings: Bindings;
  Variables: Variables;
}>();

healthRouter.get("/", (c) =>
  c.json({
    status: "ok",
    environment: c.env.ENVIRONMENT,
    timestamp: new Date().toISOString(),
  })
);
