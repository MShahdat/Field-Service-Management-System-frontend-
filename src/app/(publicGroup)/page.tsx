"use client";

import { HeroSection } from "@/shared/hero";
import { useGetAllTech } from "@/hooks";
import TechnicianLists from "@/components/module/technician/technician-lists";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import How from "@/shared/how";
import Why from "@/shared/why";
import Stats from "@/shared/stats";
import CTA from "@/shared/cta";
import WeServe from "@/shared/we.serve";
import Mission from "@/shared/mission";
import Vision from "@/shared/vision";
import { TechnicianGridSkeleton } from "@/components/module/technician/technician-skeleton";

const FEATURED_COUNT = "3";

const FeaturedTechnicians = () => {
  const { data, isPending, isError } = useGetAllTech({
    limit: FEATURED_COUNT,
  });

  if (isPending) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <TechnicianGridSkeleton />
      </div>
    )
  }

  if (isError || !data?.success) {
    return null;
  }

  const technicians = data.data ?? [];

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 space-y-6">
        <Card>
          <CardHeader
            className="flex flex-row items-center justify-between space-y-0 pb-2"
          >
            <CardTitle className="text-lg font-semibold">
              Featured Technicians
            </CardTitle>
            <Link
              href="/technician"
              className="text-sm flex items-center gap-1 font-medium text-primary hover:underline"
            >
              See all technicians{" "}
              <ArrowRight className="size-4" />
            </Link>
          </CardHeader>
        </Card>

        <TechnicianLists
          technicians={technicians}
          className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        />
      </div>
    </div>
  );
};


export default function Home() {
  return (
    <div className="bg-background">
      <HeroSection />
      <Stats />
      <Separator />
      <FeaturedTechnicians />
      <Separator />
      <How />
      <Separator />
      <Why />
      <Separator />
      <WeServe />
      <Separator />
      <Mission />
      <Separator />
      <Vision />
      <CTA />
    </div>
  );
}
