"use client";

import { useEffect, useRef, useState } from "react";
import { Dot, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChatMessage } from "@/components/ui/chat-message";
import { MinimizeButton, RefreshButton } from "@/components/ui/chat-bubble";
import type { IChatMessage } from "@/types/chatbot.type";
import { LogoIcon } from "@/assets/logo";
import { useCreateChatbot, useGetMe } from "@/hooks";
import { toast } from "sonner";
import { UserRole } from "@/types";

const ASSISTANT_INTRO: IChatMessage[] = [
  {
    role: "assistant",
    content:
      "Hi! I can help with booking, work orders, payments and feedback.",
  },
];


const isChatMessageArray = (value: unknown): value is IChatMessage[] =>
  Array.isArray(value) &&
  value.every(
    (message) =>
      message !== null &&
      typeof message === "object" &&
      (message.role === "user" || message.role === "assistant") &&
      typeof message.content === "string",
  );

export function ChatSheet({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<IChatMessage[]>(ASSISTANT_INTRO);
  const [storageLoaded, setStorageLoaded] = useState(false);
  const [input, setInput] = useState("");
  const { mutate, reset } = useCreateChatbot();
  const conversationVersion = useRef(0);
  const messageEndRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const storedMessages = sessionStorage.getItem("Chatbot");
    if (storedMessages) {
      try {
        const parsedMessages: unknown = JSON.parse(storedMessages);
        if (isChatMessageArray(parsedMessages)) {
          setMessages(parsedMessages);
        }
      } catch (error) {
        console.error("Unable to read saved chatbot messages.", error);
      }
    }
    setStorageLoaded(true);
  }, []);

  useEffect(() => {
    if (storageLoaded) {
      sessionStorage.setItem("Chatbot", JSON.stringify(messages));
    }
  }, [messages, storageLoaded]);

  useEffect(() => {
    if (isOpen && storageLoaded) {
      messageEndRef.current?.scrollIntoView({ block: "end" });
    }
  }, [messages, isOpen, storageLoaded]);

  const handleRefresh = () => {
    conversationVersion.current += 1;
    reset();
    setMessages(ASSISTANT_INTRO);
    setInput("");
    sessionStorage.removeItem("Chatbot");
  };

  const handleSend = (value = input) => {
    const content = value.trim();
    if (!content) return;
    const userMsg: IChatMessage = { role: "user", content };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    const requestVersion = conversationVersion.current;
    // TanStack Query integration will be wired here in phase 2
    mutate(
      { messages: [...messages, userMsg] },
      {
        onSuccess: (res) => {
          if (requestVersion !== conversationVersion.current) return;
          console.log('result', res);
          const msg: IChatMessage = {
            role: "assistant",
            content: res.data.reply
          }
          setMessages((prev) => [...prev, msg])
        },
        onError: (err) => {
          if (requestVersion !== conversationVersion.current) return;
          toast.error(err.message)
        }
      }
    )
  };

  if (!isOpen) return null;

  return (
    <section
      role="dialog"
      aria-labelledby="chatbot-title"
      className="fixed bottom-8 right-6 z-50 flex h-[min(631px,calc(100dvh-6rem))] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-xl border border-border bg-background shadow-xl"
    >
      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-border bg-primary p-4">
        <div className="flex items-center gap-3">
          <LogoIcon />
          <div>
            <h2 id="chatbot-title" className="text-sm font-medium text-white">
              FieldDesk Assistant
            </h2>
            <p className="text-[11px] text-white flex items-center ">
              <span className="text-green-600"><Dot /></span>Online · Assistant
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <RefreshButton onRefresh={handleRefresh} />
          <MinimizeButton onMinimize={onClose} />
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto bg-background p-2">
        <div className="flex flex-col gap-1">
          {messages.map((msg, i) => (
            <ChatMessage key={i} index={i} message={msg} messages={messages} />
          ))}
          <div ref={messageEndRef} aria-hidden="true" />
        </div>

        {/* <div className="flex flex-wrap gap-2 pt-2">
          {quickActions.map((action) => (
            <Button
              key={action}
              variant="outline"
              size="sm"
              onClick={() => handleSend(action)}
            >
              {action}
            </Button>
          ))}
        </div> */}
      </div>

      <div className="shrink-0 border-t border-border bg-background p-3">
        <div className="flex items-center gap-2">
          <Input
            placeholder="Ask about FieldDesk"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1 text-sm"
          />
          <Button
            onClick={() => handleSend()}
            disabled={!input.trim()}
            className="h-9 w-9 shrink-0 rounded-full p-0"
            aria-label="Send message"
          >
            <Send className="size-4" aria-hidden />
          </Button>
        </div>
        <p className="mt-2 text-[10px] text-muted-foreground">
          Answers cover FieldDesk only. AI can make mistakes.
        </p>
      </div>
    </section>
  );
}
