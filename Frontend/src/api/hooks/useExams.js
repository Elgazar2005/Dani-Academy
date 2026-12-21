import { useQuery } from "@tanstack/react-query";
import { exams, examQuestions } from "../../mock/student";

export function useExams() {
  return useQuery({ queryKey: ["exams"], queryFn: async () => exams });
}

// Returns the exam plus its questions, or null when the id is unknown.
export function useExam(id) {
  return useQuery({
    queryKey: ["exams", id],
    queryFn: async () => {
      const exam = exams.find((e) => e.id === id);
      return exam ? { ...exam, items: examQuestions } : null;
    },
  });
}
