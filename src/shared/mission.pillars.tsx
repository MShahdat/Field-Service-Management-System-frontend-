import { BadgeCheck, MapPin, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./how";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Verified before day one",
    body: "Background checks, skills reviews, and manager-approved onboarding. No one touches a job until they clear every gate.",
    card: "bg-primary text-primary-foreground rounded-tl-[96px] lg:rounded-tl-[120px]",
    iconStyle: "self-end text-primary-foreground",
    text: "text-primary-foreground/90",
  },
  {
    icon: BadgeCheck,
    title: "Tracked end to end",
    body: "Every booking moves through visible states — Pending to Assigned to In Progress to Completed — with work-order history to prove it.",
    card: "bg-primary/[0.07] text-foreground dark:bg-primary/15",
    iconStyle: "self-start text-primary",
    text: "text-muted-foreground",
  },
  {
    icon: MapPin,
    title: "Local, on time",
    body: "Region-based matching pairs you with nearby pros on Asia/Dhaka schedules, with live en-route and start updates.",
    card: "bg-neutral-950 text-white rounded-br-[96px] lg:rounded-br-[120px] dark:ring-1 dark:ring-white/10",
    iconStyle: "self-start text-red-400",
    text: "text-neutral-300",
  },
];

const MissionPillar = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="mb-12 flex flex-col items-center text-center sm:mb-14">
        <Eyebrow>What we stand for</Eyebrow>
        <h2 className="mt-4 max-w-xl text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
          Reliability is the product.
        </h2>
        <p className="mt-3 max-w-md text-balance text-sm leading-relaxed text-muted-foreground sm:text-base">
          Three standards behind every booking on the platform.
        </p>
      </div>

      <ul className="grid gap-5 md:grid-cols-3">
        {pillars.map((p) => (
          <li
            key={p.title}
            className={cn(
              "group flex min-h-[340px] flex-col justify-between gap-10 rounded-[20px] p-7 transition-transform duration-300 motion-safe:hover:-translate-y-1 lg:min-h-[400px] lg:p-8",
              p.card,
            )}
          >
            <p.icon
              aria-hidden
              strokeWidth={1.25}
              className={cn(
                "size-16 transition-transform duration-300 motion-safe:group-hover:scale-110 lg:size-20",
                p.iconStyle,
              )}
            />
            <div>
              <h3 className="text-xl font-semibold tracking-tight lg:text-2xl">
                {p.title}
              </h3>
              <p className={cn("mt-3 text-sm leading-relaxed", p.text)}>
                {p.body}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default MissionPillar;