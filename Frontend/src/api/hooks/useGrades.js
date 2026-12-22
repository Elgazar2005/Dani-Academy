import { useQuery } from "@tanstack/react-query";
import { grades } from "../../mock/student";

export function useGrades() {
  return useQuery({ queryKey: ["grades"], queryFn: async () => grades });
}
