import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

// Better Auth required tables — do not rename columns

export const user = sqliteTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: integer("emailVerified", { mode: "boolean" }).notNull(),
  image: text("image"),
  createdAt: integer("createdAt", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updatedAt", { mode: "timestamp" }).notNull(),
});

export const session = sqliteTable("session", {
  id: text("id").primaryKey(),
  expiresAt: integer("expiresAt", { mode: "timestamp" }).notNull(),
  token: text("token").notNull().unique(),
  createdAt: integer("createdAt", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updatedAt", { mode: "timestamp" }).notNull(),
  ipAddress: text("ipAddress"),
  userAgent: text("userAgent"),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = sqliteTable("account", {
  id: text("id").primaryKey(),
  accountId: text("accountId").notNull(),
  providerId: text("providerId").notNull(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("accessToken"),
  refreshToken: text("refreshToken"),
  idToken: text("idToken"),
  accessTokenExpiresAt: integer("accessTokenExpiresAt", { mode: "timestamp" }),
  refreshTokenExpiresAt: integer("refreshTokenExpiresAt", { mode: "timestamp" }),
  scope: text("scope"),
  password: text("password"),
  createdAt: integer("createdAt", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updatedAt", { mode: "timestamp" }).notNull(),
});

export const verification = sqliteTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: integer("expiresAt", { mode: "timestamp" }).notNull(),
  createdAt: integer("createdAt", { mode: "timestamp" }),
  updatedAt: integer("updatedAt", { mode: "timestamp" }),
});

// Application tables

export const category = sqliteTable("category", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  createdAt: integer("createdAt", { mode: "timestamp" }).notNull(),
});

export const question = sqliteTable("question", {
  id: text("id").primaryKey(),
  categoryId: text("categoryId").references(() => category.id, { onDelete: "set null" }),
  difficulty: text("difficulty", { enum: ["beginner", "intermediate", "expert"] }).notNull(),
  text: text("text").notNull(),
  explanation: text("explanation"),
  createdAt: integer("createdAt", { mode: "timestamp" }).notNull(),
});

export const option = sqliteTable("option", {
  id: text("id").primaryKey(),
  questionId: text("questionId")
    .notNull()
    .references(() => question.id, { onDelete: "cascade" }),
  text: text("text").notNull(),
  isCorrect: integer("isCorrect", { mode: "boolean" }).notNull(),
});

export const userProfile = sqliteTable("user_profile", {
  userId: text("userId")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  role: text("role", { enum: ["user", "admin"] }).notNull().default("user"),
  xp: integer("xp").notNull().default(0),
  createdAt: integer("createdAt", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updatedAt", { mode: "timestamp" }).notNull(),
});

export const quizSession = sqliteTable("quiz_session", {
  id: text("id").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  categoryId: text("categoryId").references(() => category.id, { onDelete: "set null" }),
  difficulty: text("difficulty", { enum: ["beginner", "intermediate", "expert"] }),
  questionCount: integer("questionCount").notNull(),
  score: real("score"),
  xpEarned: integer("xpEarned"),
  completedAt: integer("completedAt", { mode: "timestamp" }),
  createdAt: integer("createdAt", { mode: "timestamp" }).notNull(),
});

export const quizAnswer = sqliteTable("quiz_answer", {
  id: text("id").primaryKey(),
  sessionId: text("sessionId")
    .notNull()
    .references(() => quizSession.id, { onDelete: "cascade" }),
  questionId: text("questionId")
    .notNull()
    .references(() => question.id, { onDelete: "cascade" }),
  selectedOptionId: text("selectedOptionId")
    .notNull()
    .references(() => option.id, { onDelete: "cascade" }),
  isCorrect: integer("isCorrect", { mode: "boolean" }).notNull(),
});

export const subscription = sqliteTable("subscription", {
  id: text("id").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  plan: text("plan", { enum: ["free", "pro"] }).notNull().default("free"),
  createdAt: integer("createdAt", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updatedAt", { mode: "timestamp" }).notNull(),
});

export const category = sqliteTable("category", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  createdAt: integer("createdAt", { mode: "timestamp" }).notNull(),
});

export const question = sqliteTable("question", {
  id: text("id").primaryKey(),
  categoryId: text("categoryId").references(() => category.id, {
    onDelete: "set null",
  }),
  difficulty: text("difficulty", {
    enum: ["beginner", "intermediate", "expert"],
  }).notNull(),
  text: text("text").notNull(),
  explanation: text("explanation").notNull(),
  createdAt: integer("createdAt", { mode: "timestamp" }).notNull(),
});

export const option = sqliteTable("option", {
  id: text("id").primaryKey(),
  questionId: text("questionId")
    .notNull()
    .references(() => question.id, { onDelete: "cascade" }),
  text: text("text").notNull(),
  isCorrect: integer("isCorrect", { mode: "boolean" }).notNull(),
});

export const userProfile = sqliteTable("user_profile", {
  userId: text("userId")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  role: text("role", { enum: ["user", "admin"] }).notNull().default("user"),
  xp: integer("xp").notNull().default(0),
  createdAt: integer("createdAt", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updatedAt", { mode: "timestamp" }).notNull(),
});

export const quizSession = sqliteTable("quiz_session", {
  id: text("id").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  categoryId: text("categoryId"),
  difficulty: text("difficulty"),
  questionCount: integer("questionCount").notNull(),
  score: integer("score"),
  xpEarned: integer("xpEarned"),
  completedAt: integer("completedAt", { mode: "timestamp" }),
  createdAt: integer("createdAt", { mode: "timestamp" }).notNull(),
});

export const quizAnswer = sqliteTable("quiz_answer", {
  id: text("id").primaryKey(),
  sessionId: text("sessionId")
    .notNull()
    .references(() => quizSession.id, { onDelete: "cascade" }),
  questionId: text("questionId").notNull(),
  selectedOptionId: text("selectedOptionId").notNull(),
  isCorrect: integer("isCorrect", { mode: "boolean" }).notNull(),
});
