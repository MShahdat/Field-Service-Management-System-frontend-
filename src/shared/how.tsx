import { Badge } from "@/components/ui/badge";
import { BadgeCheck, Check, Star } from "lucide-react";

const steps = [
  {
    n: "01",
    title: "Book a service",
    body: "Tell us what's broken, pick a time slot, and we match you with a nearby pro.",
  },
  {
    n: "02",
    title: "Technician arrives",
    body: "Track your booking status in real time, from accepted to in-progress.",
  },
  {
    n: "03",
    title: "Pay & review",
    body: "Pay securely once the job's done, then rate your technician.",
  },
];


export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <Badge
      variant="outline"
      className="rounded-full border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground"
    >
      <BadgeCheck className="h-3.5 w-3.5 text-primary" aria-hidden />
      {children}
    </Badge>
  );
}

const How = () => {
  return (
    <section id="how-it-works" className="scroll-mt-24 border-y border-border/60 bg-primary/5 dark:bg-primary/10 dark:border-border">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-9 flex flex-col items-center text-center sm:mb-8">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-4 max-w-xl text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            From &ldquo;it&rsquo;s broken&rdquo; to &ldquo;it&rsquo;s fixed.&rdquo;
          </h2>
          <p className="mt-3 max-w-md text-balance text-sm leading-relaxed text-muted-foreground sm:text-base">
            Three steps, fully tracked in your dashboard.
          </p>
        </div>

        <ol className="grid gap-8 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-9">
          {steps.map((step, index) => (
            <li
              key={step.n}
              className={`p-2 rounded-xl shadow-xl border-2 pt-5 border-t-primary`}
            >
              <span
                aria-hidden
                className="font-serif text-6xl font-medium italic leading-none text-primary sm:text-7xl"
              >
                {step.n}
              </span>
              <h3 className="mt-5 px-2 text-lg font-bold tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-1.5 px-2 min-h-12 text-sm leading-relaxed text-muted-foreground">
                {step.body}
              </p>

              {index === 0 && (
                <div className="mt-5 rounded-2xl border border-border/70 bg-card p-4 shadow-[0_16px_40px_rgba(36,24,20,0.09)] dark:border-border dark:shadow-[0_16px_40px_rgba(0,0,0,0.25)] sm:p-5">
                  <p className="mb-2.5 text-xs text-muted-foreground">Pick a time slot</p>
                  <div className="grid grid-cols-3 gap-2">
                    {["10:00", "12:00", "3:00"].map((time) => (
                      <span
                        key={time}
                        className={`rounded-xl border px-2 py-2.5 text-center text-xs font-semibold ${time === "12:00" ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background/40 text-foreground"}`}
                      >
                        {time}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {index === 1 && (
                <div className="mt-5 space-y-2.5 rounded-2xl border border-border/70 bg-card p-4 shadow-[0_16px_40px_rgba(36,24,20,0.09)] dark:border-border dark:shadow-[0_16px_40px_rgba(0,0,0,0.25)] sm:p-5">
                  {["Assigned", "Started", "Completed"].map((status, statusIndex) => (
                    <div key={status} className="flex items-center gap-2.5">
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full ${statusIndex < 2 ? "bg-primary text-primary-foreground" : "border-2 border-border"}`}
                      >
                        {statusIndex < 2 && <Check className="h-3 w-3" strokeWidth={3} aria-hidden />}
                      </span>
                      <span className="text-xs font-semibold text-foreground">{status}</span>
                    </div>
                  ))}
                </div>
              )}

              {index === 2 && (
                <div className="mt-5 rounded-2xl border border-border/70 bg-card p-4 shadow-[0_16px_40px_rgba(36,24,20,0.09)] dark:border-border dark:shadow-[0_16px_40px_rgba(0,0,0,0.25)] sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-foreground">Payment</span>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                      Secure
                    </span>
                  </div>
                  <div className="mt-4 flex justify-center gap-1" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }, (_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="h-5 w-5 fill-[#ff9800] text-[#ff9800] sm:h-6 sm:w-6"
                        aria-hidden
                      />
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default How;