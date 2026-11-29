"use client";

import { Copy, MessageCircle, ThumbsDown, ThumbsUp } from "lucide-react";
import type { IChatMessage } from "@/types/chatbot.type";
import { toPlainText } from "@/utils";
import { ChatMarkdown } from "./chat.markdown";

type ChatMessageProps = {
  message: IChatMessage;
  index: number;
  messages: IChatMessage[];
};

const dayLabels: Record<string, string> = {
  today: "Today",
};

function getDayLabel(messageDate: Date) {
  const now = new Date();
  const isToday = messageDate.toDateString() === now.toDateString();
  if (isToday) return dayLabels.today;
  return messageDate.toLocaleDateString([], { month: "short", day: "numeric" });
}

export function ChatMessage({
  message,
  index,
  messages: _messages,
}: ChatMessageProps) {
  const isAssistant = message.role === "assistant";
  const now = new Date();

  const showDayLabel = index === 0;

  return (
    <div className="w-full">
      {showDayLabel && (
        <div className="mb-2 flex w-full justify-center">
          <span className="text-[11px] font-medium text-muted-foreground">
            {getDayLabel(now)}
          </span>
        </div>
      )}

      {isAssistant ? (
        <div className="mb-5 flex w-full items-start gap-2">
          <div className="mt-5 size-8 shrink-0 rounded-full bg-primary/10 text-primary flex items-center justify-center">
            <MessageCircle className="size-4" aria-hidden />
          </div>
          <div className="min-w-0 max-w-[82%]">
            <p className="mb-1.5 text-[11px] font-medium text-muted-foreground">
              FieldDesk
            </p>
            <div className="rounded-2xl rounded-tl-sm border border-border bg-card px-4 py-2 text-sm leading-6 text-card-foreground shadow-sm whitespace-pre-wrap break-words">
              {
                <ChatMarkdown>{message.content}</ChatMarkdown>
              }
            </div>
            <p className="mt-1 text-[10px] text-muted-foreground">
              {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </p>
          </div>
        </div>
      ) : (
        <div className="mb-5 flex w-full justify-end">
          <div className="flex max-w-[82%] flex-col items-end">
            <p className="mb-1.5 text-[11px] font-medium text-muted-foreground">
              You
            </p>
            <div className="rounded-2xl rounded-tr-sm bg-primary px-4 py-2 text-sm leading-5 text-primary-foreground shadow-sm whitespace-pre-wrap break-words">
              {message.content}
            </div>
            <p className="mt-1 text-[10px] text-muted-foreground">
              {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
