import { useQuery } from "@tanstack/react-query";
import { attendance } from "../../mock/student";

export function useAttendance() {
  return useQuery({ queryKey: ["attendance"], queryFn: async () => attendance });
}
