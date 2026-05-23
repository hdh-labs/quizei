export type Difficulty = "Beginner" | "Intermediate" | "Expert";
export type OptionIndex = 0 | 1 | 2 | 3;

export interface QuestionFormState {
  text: string;
  explanation: string;
  difficulty: Difficulty;
  categoryId: string;
  options: [string, string, string, string];
  correctOptionIndex: OptionIndex;
}

export interface AdminQuestion {
  id: string;
  text: string;
  explanation: string;
  difficulty: Difficulty;
  categoryId: string;
  categoryName: string;
  options: Array<{ id?: string; text: string }>;
  correctOptionIndex: OptionIndex;
}

const EMPTY: QuestionFormState = {
  text: "",
  explanation: "",
  difficulty: "Beginner",
  categoryId: "",
  options: ["", "", "", ""],
  correctOptionIndex: 0,
};

export function useQuestionForm(apiUrl: string) {
  const modalOpen = ref(false);
  const editTarget = ref<AdminQuestion | null>(null);
  const form = ref<QuestionFormState>({ ...EMPTY, options: ["", "", "", ""] });
  const saving = ref(false);

  function openCreate(): void {
    editTarget.value = null;
    form.value = { ...EMPTY, options: ["", "", "", ""] };
    modalOpen.value = true;
  }

  function openEdit(q: AdminQuestion): void {
    editTarget.value = q;
    form.value = {
      text: q.text,
      explanation: q.explanation,
      difficulty: q.difficulty,
      categoryId: q.categoryId,
      options: q.options.map((o) => o.text) as [string, string, string, string],
      correctOptionIndex: q.correctOptionIndex,
    };
    modalOpen.value = true;
  }

  async function saveQuestion(onSuccess: () => Promise<void>): Promise<void> {
    saving.value = true;
    try {
      const body = { ...form.value };
      if (editTarget.value) {
        await $fetch(`${apiUrl}/api/admin/questions/${editTarget.value.id}`, {
          method: "PUT",
          body,
          credentials: "include",
        });
      } else {
        await $fetch(`${apiUrl}/api/admin/questions`, {
          method: "POST",
          body,
          credentials: "include",
        });
      }
      modalOpen.value = false;
      await onSuccess();
    } finally {
      saving.value = false;
    }
  }

  return { modalOpen, editTarget, form, saving, openCreate, openEdit, saveQuestion };
}
