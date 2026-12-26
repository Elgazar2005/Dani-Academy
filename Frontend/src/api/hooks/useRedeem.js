import { useMutation, useQueryClient } from "@tanstack/react-query";
import { actions } from "../../mock/studentStore";

// Redeems a printed code. The real check happens on the backend. In the demo any 8 characters work:
// with a lessonId the code unlocks that lesson, without one it adds 200 EGP to the wallet.
export function useRedeem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ code, lessonId }) => {
      if (code.replace(/[^a-z0-9]/gi, "").length < 8) throw new Error("short");
      actions.redeem(lessonId);
      return { lessonId };
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["lessons"] }),
  });
}
