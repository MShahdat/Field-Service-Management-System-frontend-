import { createChatbot } from "@/api";
import { useMutation } from "@tanstack/react-query";



export const useCreateChatbot = () => {
  return useMutation({
    mutationFn: createChatbot,
  });
};