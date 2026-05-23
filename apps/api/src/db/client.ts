import { drizzle } from "drizzle-orm/d1";
import type { DrizzleClient } from "../types";
import * as schema from "./schema";

export function createDb(d1: D1Database): DrizzleClient {
  return drizzle(d1, { schema });
}
