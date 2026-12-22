import { useQuery } from "@tanstack/react-query";
import { leaderboard, mistakes, streak } from "../../mock/student";

export function useStreak() {
  return useQuery({ queryKey: ["streak"], queryFn: async () => streak });
}

export function useLeaderboard() {
  return useQuery({ queryKey: ["leaderboard"], queryFn: async () => leaderboard });
}

export function useMistakes() {
  return useQuery({ queryKey: ["mistakes"], queryFn: async () => mistakes });
}
