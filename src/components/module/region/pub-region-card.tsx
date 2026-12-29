"use client";

import { ArrowRight, UserRound, Wrench } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetSingleRegion } from "@/hooks";
import type { IRegion } from "@/types";
import { getFallbackText } from "@/utils";
import RegionCardBackground from "./region.background";


type Props = {
  region: IRegion;
};

type TeamMember = {
  id: string;
  name: string;
  profileImg?: string | null;
};

type TeamRowProps = {
  icon: typeof UserRound;
  label: string;
  people: TeamMember[];
  pending: boolean;
};

const AVATAR_SKELETON_KEYS = [
  "avatar-skeleton-1",
  "avatar-skeleton-2",
  "avatar-skeleton-3",
];

const AvatarStack = ({
  people,
  pending,
}: Pick<TeamRowProps, "people" | "pending">) => {
  if (pending) {
    return (
      <div className="flex -space-x-1.5">
        {AVATAR_SKELETON_KEYS.map((key) => (
          <Skeleton key={key} className="size-7 rounded-full border-2 border-card" />
        ))}
      </div>
    );
  }

  if (people.length === 0) {
    return <span className="text-xs text-muted-foreground">None assigned</span>;
  }

  const visible = people.slice(0, 4);
  const remaining = people.length - visible.length;

  return (
    <div className="flex items-center">
      <div className="flex -space-x-1.5">
        {visible.map((person) => (
          <Avatar key={person.id} className="size-7 border-2 border-card">
            <AvatarImage src={person.profileImg ?? ""} alt={person.name} />
            <AvatarFallback className="bg-primary/10 text-[10px] font-semibold text-primary">
              {getFallbackText(person.name)}
            </AvatarFallback>
          </Avatar>
        ))}
      </div>

      {remaining > 0 && (
        <span className="ml-1.5 text-xs font-medium text-muted-foreground">
          +{remaining}
        </span>
      )}
    </div>
  );
};

const TeamRow = ({ icon: Icon, label, people, pending }: TeamRowProps) => (
  <div className="flex h-12 items-center justify-between gap-3 border-t border-border/60">
    <span className="flex items-center gap-2 text-xs font-semibold">
      <Icon className="size-4 text-primary" aria-hidden />
      {label}
    </span>
    <AvatarStack people={people} pending={pending} />
  </div>
);

const PubRegionCard = ({ region }: Props) => {
  const { data, isPending } = useGetSingleRegion(region.id);
  const detail = data?.data;
  const managers = detail?.manager ?? region.manager ?? [];
  const technicians = detail?.technicians ?? region.technicians ?? [];

  const countsPending =
    (region.manager === undefined || region.technicians === undefined) &&
    isPending;

  return (
    <Link
      href={`/region/details?id=${region.id}`}
      className="group block h-full rounded-3xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <article className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-foreground p-2.5 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
        <RegionCardBackground image={data?.data?.coverImage ?? region.coverImage} />

        <span
          className={`absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold ${region.isActive ? "text-emerald-700" : "text-stone-600"
            }`}
        >
          <span className="size-1.5 rounded-full bg-current" aria-hidden />
          {region.isActive ? "Active" : "Inactive"}
        </span>

        {/* Content panel */}
        <div className="relative mt-[120px] flex flex-1 flex-col rounded-2xl bg-card p-4 text-card-foreground">
          <h3 title={region.area} className="truncate text-lg font-bold">
            {region.area}
          </h3>

          <p className="mt-1 mb-3 line-clamp-2 min-h-10 text-xs leading-5 text-muted-foreground">
            {region.description?.trim() ||
              "No description has been added for this region yet."}
          </p>

          <TeamRow
            icon={UserRound}
            label="Managers"
            pending={countsPending}
            people={managers.map((manager) => ({
              id: manager.id,
              name: manager.user.name,
              profileImg: manager.user.profileImg,
            }))}
          />

          <TeamRow
            icon={Wrench}
            label="Technicians"
            pending={countsPending}
            people={technicians.map((technician) => ({
              id: technician.id,
              name: technician.user.name,
              profileImg: technician.user.profileImg,
            }))}
          />

          <div className="mt-auto pt-3">
            <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[#1f1a17] dark:bg-foreground py-2.5 text-xs font-semibold text-white dark:text-background transition-colors group-hover:bg-primary dark:group-hover:bg-primary dark:group-hover:text-white">
              View region details
              <ArrowRight className="size-3.5" aria-hidden />
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default PubRegionCard;