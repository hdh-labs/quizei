import { cors } from "hono/cors";
import type { Bindings, Variables } from "../types";
import type { MiddlewareHandler } from "hono";

export function createCorsMiddleware(): MiddlewareHandler<{
  Bindings: Bindings;
  Variables: Variables;
}> {
  return async (c, next) => {
    const handler = cors({
      origin: c.env.CORS_ORIGIN,
      allowHeaders: ["Content-Type", "Authorization"],
      allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      exposeHeaders: ["Content-Length"],
      maxAge: 600,
      credentials: true,
    });
    return handler(c, next);
  };
}
