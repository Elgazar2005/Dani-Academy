import { useQuery } from "@tanstack/react-query";
import { lessons } from "../../mock/student";

// Swap the queryFn bodies for real API calls (api/client) once the backend exists.
export function useLessons() {
  return useQuery({ queryKey: ["lessons"], queryFn: async () => lessons });
}

export function useLesson(id) {
  return useQuery({
    queryKey: ["lessons", id],
    queryFn: async () => lessons.find((l) => l.id === id) ?? null,
  });
}
