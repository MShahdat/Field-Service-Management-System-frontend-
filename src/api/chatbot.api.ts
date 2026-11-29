import apiClient from "@/lib/apiClient";
import { IChatPayload } from "@/types/chatbot.type";


export const createChatbot = (payload: IChatPayload) => {
  return apiClient(`/chatbot/message`, {
    method: "POST",
    body: payload,
  });
};


