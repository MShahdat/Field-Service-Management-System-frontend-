import ReactMarkdown from "react-markdown";

export function ChatMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      skipHtml
      allowedElements={["p", "strong", "em", "ol", "ul", "li", "a", "br", "code"]}
      unwrapDisallowed
      components={{
        p: ({ children }) => <p className="mb-1.5 last:mb-0">{children}</p>,
        ol: ({ children }) => <ol className="my-1 list-decimal pl-5 -space-y-2 -mt-3 -mb-3">{children}</ol>,
        ul: ({ children }) => <ul className="my-1 list-disc space-y-1 pl-5">{children}</ul>,
        strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
        a: ({ href, children }) => (
          <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            {children}
          </a>
        ),
        code: ({ children }) => (
          <code className="rounded bg-background/60 px-1 py-0.5 text-[12px]">{children}</code>
        ),
      }}
    >
      {children}
    </ReactMarkdown>
  );
}