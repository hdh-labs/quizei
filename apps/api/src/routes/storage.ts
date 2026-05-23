import { Hono } from "hono";
import type { Bindings, Variables } from "../types";

const ALLOWED_CONTENT_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
] as const;

type AllowedContentType = (typeof ALLOWED_CONTENT_TYPES)[number];

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

type UploadBody = {
  filename: string;
  contentType: string;
  size: number;
};

export const storageRouter = new Hono<{
  Bindings: Bindings;
  Variables: Variables;
}>();

storageRouter.post("/upload-url", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: "Unauthorized" }, 401);

  const body = await c.req.json<UploadBody>();

  const isAllowed = (ALLOWED_CONTENT_TYPES as readonly string[]).includes(
    body.contentType
  );
  if (!isAllowed) return c.json({ error: "Content type not allowed" }, 400);
  if (body.size > MAX_FILE_SIZE_BYTES)
    return c.json({ error: "File too large" }, 400);

  const key = `${user.id}/${crypto.randomUUID()}-${body.filename}`;
  await c.env.BUCKET.put(key, new ArrayBuffer(0), {
    httpMetadata: { contentType: body.contentType as AllowedContentType },
  });

  return c.json({ key, uploadPath: `/api/storage/${key}` });
});
