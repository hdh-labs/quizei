export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string; code?: string };

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  image: string | null;
};

export type PaginatedResponse<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};

// Quiz shared types

export type Difficulty = "beginner" | "intermediate" | "expert";

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  createdAt: number;
};

export type QuizOption = {
  id: string;
  text: string;
};

export type QuizQuestion = {
  id: string;
  text: string;
  options: QuizOption[];
};

export type QuizStartResponse = {
  sessionId: string;
  questions: QuizQuestion[];
};

export type AnswerResponse = {
  isCorrect: boolean;
  correctOptionId: string | null;
  explanation: string | null;
};

export type CompleteResponse = {
  score: number;
  total: number;
  xpEarned: number;
  totalXp: number;
  level: string;
};

export type QuizHistoryItem = {
  sessionId: string;
  categoryId: string | null;
  difficulty: string | null;
  score: number | null;
  total: number;
  xpEarned: number | null;
  completedAt: number | null;
};

export type ReviewItem = {
  questionId: string;
  text: string | null;
  explanation: string | null;
  selectedOptionId: string;
  correctOptionId: string | null;
  isCorrect: boolean;
  options: QuizOption[];
};

export type UserQuizProfile = {
  userId: string;
  xp: number;
  role: "user" | "admin";
  level: string;
};
