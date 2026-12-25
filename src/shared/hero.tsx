"use client";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetPublicStats } from "@/hooks";
import { cn } from "@/lib/utils";
import { PublicAnalytics } from "@/types";
import { ArrowRight, CreditCard, MapPin, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ServiceFlowAnimation } from "./hero-animation";

const Stats = () => {
  const { data, isPending } = useGetPublicStats();

  if (isPending) {
    return (
      <div className="grid max-w-md grid-cols-3 gap-6" aria-hidden>
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-14 w-full bg-white/15" />
        ))}
      </div>
    );
  }

  const analytics: Partial<PublicAnalytics> = data?.data ?? {};
  const rating = Number(analytics.totalAvgRating ?? 0);

  const items = [
    {
      value: `${(analytics.totalCompletedServices ?? 0).toLocaleString()}+`,
      label: "Services completed",
    },
    { value: `${rating.toFixed(2)}/5`, label: "Average rating" },
    { value: "24/7", label: "Dispatch support" },
  ];

  return (
    <dl className="grid max-w-md grid-cols-3 divide-x divide-white/20">
      {items.map(({ value, label }) => (
        <div key={label} className="flex flex-col-reverse gap-1 px-4 first:pl-0 last:pr-0 sm:px-6">
          <dt className="text-xs leading-tight text-white/70">{label}</dt>
          <dd className="text-xl font-semibold tabular-nums tracking-tight">{value}</dd>
        </div>
      ))}
    </dl>
  );
};

const HIGHLIGHTS = [
  { icon: ShieldCheck, label: "Verified pros" },
  { icon: MapPin, label: "Live job updates" },
  { icon: CreditCard, label: "Pay after the job" },
];

// Fixed positions, so server and client render the same stars.
const STARS = Array.from({ length: 40 }, (_, i) => ({
  left: (i * 37) % 100,
  top: (i * 23) % 48,
}));

export const HeroSection = () => {
  return (
    <section className="relative flex overflow-hidden bg-linear-to-b from-[#3b0309] via-[#5c0710] to-[#b3121e] text-white lg:min-h-[calc(100svh-4rem)]">
      {/* Night sky */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="absolute size-0.5 rounded-full bg-white/70 motion-safe:animate-pulse"
            style={{ left: `${s.left}%`, top: `${s.top}%`, animationDelay: `${(i % 7) * 0.4}s` }}
          />
        ))}
        <span className="absolute right-[7%] top-[9%] size-16 rounded-full bg-[#f4efda] shadow-[0_0_60px_15px_rgba(244,239,218,0.25)]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:pb-4 lg:pt-8">
        {/* Left: content */}
        <div className="relative z-10 flex flex-col items-start gap-8 text-left lg:self-stretch">
          <div className="flex flex-col items-start gap-6 lg:my-auto">
            <div className="flex flex-col items-start gap-4">
              <Badge
                variant="outline"
                className="gap-1.5 rounded-full border-transparent bg-white px-3 py-1 text-xs font-medium text-neutral-800"
              >
                <ShieldCheck className="size-3.5 text-red-700" aria-hidden />
                Verified professionals only
              </Badge>

              <h1 className="max-w-2xl text-balance text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl xl:text-7xl">
                Every home service, <span className="text-[#ff6b75]">one platform</span>
              </h1>

              <p className="max-w-lg text-base leading-relaxed text-white/80">
                Book verified technicians for any home service, with on-time
                guarantees and updates from request to payment.
              </p>
            </div>

            {/* TODO: point these at your real routes */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 gap-2 rounded-xl bg-red-700 px-6 text-sm font-medium text-white ring-1 ring-white/25 hover:bg-red-600",
                )}
              >
                Book a service
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                href="/#how-it-works"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 rounded-xl border-transparent bg-white px-6 text-sm font-medium text-neutral-950 hover:bg-red-50 hover:text-neutral-950 dark:bg-white dark:hover:bg-red-50",
                )}
              >
                How it works
              </Link>
            </div>

          </div>

          {/* Sits on the ground, level with the step picker */}
          <ul className="grid w-full max-w-xl gap-1 rounded-2xl bg-white/10 p-2 ring-1 ring-white/15 sm:grid-cols-3">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex min-h-10 items-center justify-center gap-2 px-2 text-sm font-medium">
                <Icon className="size-4 shrink-0 text-[#ff6b75]" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: house animation, anchored to the bottom */}
        <div className="flex items-end justify-center self-end">
          <ServiceFlowAnimation className="w-full max-w-xl" />
        </div>
      </div>
    </section>
  );
};