import Link from "next/link";
import { Check, Home, UsersRound, Wrench } from "lucide-react";
import { Eyebrow } from "./how";

const audiences = [
  {
    icon: Home,
    title: "Homeowners",
    actions: ["Book in minutes", "Track in real time", "Pay when done"],
    body: "Book in minutes, track in real time, and pay securely once the job is done — with job-linked reviews you can trust.",
    cta: { label: "Find a technician", href: "/technician" },
  },
  {
    icon: Wrench,
    title: "Technicians",
    actions: ["Get local jobs", "Set weekly availability", "Receive payouts"],
    body: "A steady stream of local jobs, clear weekly availability, and payouts released when customers mark work complete.",
    cta: { label: "Join as a pro", href: "/register" },
  },
  {
    icon: UsersRound,
    title: "Managers",
    actions: ["Oversee a region", "Assign technicians", "Control quality"],
    body: "Region oversight, technician assignment, and service quality control — with a verification pipeline for every new manager.",
    cta: { label: "Apply as manager", href: "/manager-apply" },
  },
];

const WeServe = () => {
  return (
    <div className="bg-primary/5 dark:bg-primary/10">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="mb-12 flex flex-col items-center text-center sm:mb-14">
          <Eyebrow>Who we serve</Eyebrow>
          <h2 className="mt-4 max-w-xl text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
            Built for everyone on the job.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {audiences.map((a) => (
            <div
              key={a.title}
              className="flex flex-col rounded-[20px] border border-b-[6px] border-border border-b-primary bg-card p-6 transition-all duration-300 hover:shadow-lg motion-safe:hover:-translate-y-1 lg:p-7"
            >
              <div className="flex items-center gap-3">
                <a.icon className="size-8 text-primary" strokeWidth={1.5} aria-hidden />
                <h3 className="text-xl font-semibold tracking-tight">{a.title}</h3>
              </div>

              <ul className="mt-5">
                {a.actions.map((action) => (
                  <li
                    key={action}
                    className="flex items-center gap-3 border-b border-border py-3 text-sm font-semibold"
                  >
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    {action}
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {a.body}
              </p>

              <div className="mt-auto pt-6">
                <Link
                  href={a.cta.href}
                  className="flex min-h-11 items-center justify-center rounded-[10px] bg-primary/10 px-4 text-sm font-semibold text-primary outline-none transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring/50 dark:bg-primary/20 dark:text-red-300"
                >
                  {a.cta.label}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default WeServe;