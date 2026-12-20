import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sampleCodes } from "../../mock/student";

// Checks a printed code. The real check happens on the backend; this only knows the sample code.
export function useRedeem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (code) => {
      const hit = sampleCodes[code.trim().toUpperCase()];
      if (!hit) throw new Error("invalid_code");
      return hit;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["lessons"] }),
  });
}
