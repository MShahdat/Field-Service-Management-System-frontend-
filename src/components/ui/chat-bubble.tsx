"use client";

import { cn } from "cn";
import { MessageCircle, Minus, RefreshCw, X } from "lucide-react";

export function ChatBubble({
  isOpen,
  onToggle,
}: {
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
      className={cn(
        "fixed bottom-25 right-5 z-[100] flex h-12 w-12 lg:h-14 lg:w-14 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/40 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
        isOpen && "opacity-0 pointer-events-none -translate-y-2",
      )}
    >
      <MessageCircle className="size-5 shrink-0" aria-hidden />
      <span className="sr-only">{isOpen ? "Close chatbot" : "Open chatbot"}</span>
      {!isOpen && (
        <span className="absolute -top-1 -right-1 size-2 shrink-0 rounded-full bg-destructive border-2 border-background" aria-hidden />
      )}
    </button>
  );
}

export function MinimizeButton({
  onMinimize,
}: {
  onMinimize: () => void;
}) {
  return (
    <button
      onClick={onMinimize}
      aria-label="Minimize chatbot"
      className="absolute top-3 right-3 size-7 shrink-0 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-[10px] font-medium transition-colors hover:bg-secondary/80"
    >
      <span className="sr-only">Minimize chatbot</span>
      <Minus className="size-4" aria-hidden />
    </button>
  );
}


export function RefreshButton({
  onRefresh,
}: {
  onRefresh: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onRefresh}
      aria-label="Refresh chatbot"
      className="absolute top-3 right-11 size-7 shrink-0 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-[10px] font-medium transition-colors hover:bg-secondary/80"
    >
      <span className="sr-only">Refresh chatbot</span>
      <RefreshCw className="size-3.5" aria-hidden />
    </button>
  );
}
