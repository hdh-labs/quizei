export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  text: string;
  options: QuizOption[];
}

export interface QuizSession {
  sessionId: string;
  questions: QuizQuestion[];
  currentIndex: number;
  answers: Record<string, string>;
}

export interface AnswerResult {
  isCorrect: boolean;
  correctOptionId: string;
  explanation: string;
}

export interface CompleteResult {
  score: number;
  total: number;
  xpEarned: number;
  totalXp: number;
  level: string;
}

export interface StartQuizConfig {
  categoryId?: string;
  difficulty: "Beginner" | "Intermediate" | "Expert";
  questionCount: 10 | 20 | 30;
}

const session = ref<QuizSession | null>(null);
const lastResult = ref<CompleteResult | null>(null);

export function useQuiz() {
  const config = useRuntimeConfig();
  const apiUrl = config.public.apiUrl as string;

  const currentQuestion = computed(() =>
    session.value ? session.value.questions[session.value.currentIndex] : null,
  );

  const isLastQuestion = computed(() => {
    if (!session.value) return false;
    return session.value.currentIndex === session.value.questions.length - 1;
  });

  const progress = computed(() => {
    if (!session.value) return { current: 0, total: 0 };
    return {
      current: session.value.currentIndex + 1,
      total: session.value.questions.length,
    };
  });

  async function startQuiz(quizConfig: StartQuizConfig): Promise<string> {
    const data = await $fetch<{ sessionId: string; questions: QuizQuestion[] }>(
      `${apiUrl}/api/quiz/start`,
      { method: "POST", body: quizConfig, credentials: "include" },
    );
    session.value = {
      sessionId: data.sessionId,
      questions: data.questions,
      currentIndex: 0,
      answers: {},
    };
    lastResult.value = null;
    return data.sessionId;
  }

  async function submitAnswer(optionId: string): Promise<AnswerResult> {
    if (!session.value) throw new Error("No active session");
    const result = await $fetch<AnswerResult>(
      `${apiUrl}/api/quiz/${session.value.sessionId}/answer`,
      {
        method: "POST",
        body: { questionId: currentQuestion.value?.id, optionId },
        credentials: "include",
      },
    );
    session.value.answers[currentQuestion.value!.id] = optionId;
    return result;
  }

  async function completeQuiz(): Promise<CompleteResult> {
    if (!session.value) throw new Error("No active session");
    const result = await $fetch<CompleteResult>(
      `${apiUrl}/api/quiz/${session.value.sessionId}/complete`,
      { method: "POST", credentials: "include" },
    );
    lastResult.value = result;
    return result;
  }

  function nextQuestion(): void {
    if (!session.value) return;
    if (!isLastQuestion.value) {
      session.value.currentIndex++;
    }
  }

  function clearSession(): void {
    session.value = null;
  }

  return {
    session: readonly(session),
    lastResult: readonly(lastResult),
    currentQuestion,
    isLastQuestion,
    progress,
    startQuiz,
    submitAnswer,
    completeQuiz,
    nextQuestion,
    clearSession,
  };
}
