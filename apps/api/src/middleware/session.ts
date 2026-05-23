import type { MiddlewareHandler } from "hono";
import type { Bindings, Variables } from "../types";
import { createAuth } from "../auth";

export function createSessionMiddleware(): MiddlewareHandler<{
  Bindings: Bindings;
  Variables: Variables;
}> {
  return async (c, next) => {
    const auth = createAuth(c.env);
    const result = await auth.api.getSession({ headers: c.req.raw.headers });
    const u = result?.user;
    c.set("user", u ? { id: u.id, email: u.email, name: u.name, image: u.image ?? null } : null);
    c.set("session", result?.session ?? null);
    await next();
  };
}
