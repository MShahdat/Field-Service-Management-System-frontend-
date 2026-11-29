"use client";

import { useState } from "react";
import { ChatBubble } from "@/components/ui/chat-bubble";
import { ChatSheet } from "@/components/module/chatbot/chat-sheet";

export function AiChatbot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <ChatSheet isOpen={isOpen} onClose={() => setIsOpen(false)} />
      <ChatBubble isOpen={isOpen} onToggle={() => setIsOpen((p) => !p)} />
    </>
  );
}

export default AiChatbot;
