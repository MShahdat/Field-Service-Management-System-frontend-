"use client";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetPublicStats } from "@/hooks";
import { cn } from "@/lib/utils";
import { PublicAnalytics } from "@/types";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ServiceFlowAnimation } from "./hero-animation";


const Stats = () => {
  const { data, isPending } = useGetPublicStats();

  if (isPending) {
    return (
      <div className="grid max-w-md grid-cols-3 gap-6" aria-hidden>
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-14 w-full" />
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
    <dl className="grid max-w-md grid-cols-3 divide-x divide-border">
      {items.map(({ value, label }) => (
        <div
          key={label}
          className="flex flex-col-reverse gap-1 px-4 first:pl-0 last:pr-0 sm:px-6"
        >
          <dt className="text-xs leading-tight text-muted-foreground">
            {label}
          </dt>
          <dd className="text-xl font-semibold tabular-nums tracking-tight">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
};

export const HeroSection = () => {
  return (
    <section className="relative flex overflow-hidden bg-linear-to-bl from-primary/1 to-primary/5  text-foreground lg:min-h-[calc(100svh-4rem)]">
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:py-4">
        {/* Left: content */}
        <div className="flex flex-col items-start gap-6 text-left">
          <div className="flex flex-col items-start gap-4">
            <Badge
              variant="outline"
              className="gap-1.5 rounded-full border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground"
            >
              <ShieldCheck className="size-3.5 text-primary" aria-hidden />
              Verified professionals only
            </Badge>

            <h1 className="max-w-2xl text-balance text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl xl:text-7xl">
              Every home service, <span className="text-primary">one platform</span>
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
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
                "h-11 gap-2 rounded-xl px-6 text-sm font-medium",
              )}
            >
              Book a service
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/#how-it-works"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 rounded-xl px-6 text-sm font-medium",
              )}
            >
              How it works
            </Link>
          </div>

          <div className="w-full border-t border-border pt-6">
            <Stats />
          </div>
        </div>

        {/* Right: cutaway house animation */}
        <div className="flex items-center justify-center">
          <ServiceFlowAnimation className="w-full max-w-xl" />
        </div>
      </div>
    </section>
  );
};