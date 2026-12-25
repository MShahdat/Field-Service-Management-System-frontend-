"use client";

import How from "@/shared/how";
import Why from "@/shared/why";
import { Separator } from "@/components/ui/separator";
import AboutHero from "@/shared/about.hero";
import Stats from "@/shared/stats";
import CTA from "@/shared/cta";
import WeServe from "@/shared/we.serve";
import MissionPillar from "@/shared/mission.pillars";


export default function AboutPage() {
  return (
    <div className="">
      <AboutHero />
      <Stats />
      <How />
      <Separator />
      <MissionPillar />
      <WeServe />
      <Why />
      <Separator />
      <CTA />
    </div>
  );
}
