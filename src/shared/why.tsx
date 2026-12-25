import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "./how";

const values = [
  {
    proof: "Background-checked",
    title: "Vetted, not just verified",
    body: "Every technician passes a background check and a skills review before they touch a single job.",
  },
  {
    proof: "Live tracking",
    title: "On time, or we make it right",
    body: "Live status updates mean no guessing when your technician will show up.",
  },
  {
    proof: "Job-linked ratings",
    title: "Reviewed by real customers",
    body: "Ratings are tied to completed jobs only — no fake five-stars.",
  },
];

const Why = () => {
  return (
    <section className="border-y border-border bg-secondary/20 py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[320px_1fr] lg:gap-12">
        {/* heading and actions */}
        <div className="flex flex-col items-start">
          <Eyebrow>Why FieldDesk</Eyebrow>
          <h2 className="mt-4 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-[40px]">
            We take reliability personally.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            The safeguards that make every booking feel safe.
          </p>

          <div className="mt-7 flex w-full flex-col gap-3 sm:max-w-xs">
            <Button asChild className="h-[46px] w-full rounded-xl font-semibold">
              <Link href="/technician">
                Find your technician
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-[46px] w-full rounded-xl font-semibold"
            >
              <Link href="/support">How booking works</Link>
            </Button>
          </div>
        </div>

        {/* inspection checklist */}
        <ul className="divide-y divide-border rounded-[22px] border border-border bg-card shadow-[0_12px_32px_#0000000f]">
          {values.map((v) => (
            <li
              key={v.title}
              className="flex flex-col sm:flex-row items-center gap-x-5 gap-y-4 px-5 py-6"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Check className="size-6" aria-hidden />
              </span>

              <div className="min-w-0 flex-1 items-center justify-center">
                <h3 className="text-lg text-center sm:text-left font-bold">{v.title}</h3>
                <p className="mt-1.5 text-sm text-center sm:text-left leading-relaxed text-muted-foreground">
                  {v.body}
                </p>
              </div>

              {/* stamp */}
              <span className="ml-16 w-[150px] shrink-0 sm:-rotate-4 rounded-lg border-2 border-primary p-2 text-center text-xs font-extrabold text-primary sm:ml-0 dark:border-red-400 dark:text-red-400">
                {v.proof}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Why;