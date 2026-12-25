"use client";

import Link from "next/link";
import { ArrowRight, Clock, UsersRound, Wrench } from "lucide-react";
import type { ICategory } from "@/types";
import { dedupeTechniciansById, formatDuration } from "@/utils";
import CategoryBg from "./category-bg";


type Props = {
  category: ICategory;
};

const PublicCategoryCard = ({ category }: Props) => {
  const uniqueTechnicians = dedupeTechniciansById(
    category.skill?.flatMap((skill) => skill.technician ?? []) ?? [],
  );

  const availableTechnicians = uniqueTechnicians.filter(
    (technician) => technician.status === "AVAILABLE",
  ).length;
  const isActive = category.isActive !== false;
  const hasAvailable = isActive && availableTechnicians > 0;
  const coverImage = category.coverImage as string | null;

  return (
    <Link href={`/category/details?id=${category.id}`} className="group">
      <article className="relative flex h-full flex-col overflow-hidden rounded-[20px] border border-border bg-card text-card-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
        {/* cover */}
        <div className="relative h-[160px] shrink-0">
          {coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={coverImage}
              alt={`${category.name} cover`}
              loading="lazy"
              className="size-full object-cover"
            />
          ) : (
            <div className="relative size-full overflow-hidden bg-primary">
              <CategoryBg />
            </div>
          )}

          <span
            className={`absolute right-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-full px-[11px] py-[5px] text-xs font-bold ${hasAvailable
              ? "bg-accent text-accent-foreground"
              : "bg-muted text-muted-foreground"
              }`}
          >
            <span className="size-1.5 rounded-full bg-current" aria-hidden />
            {isActive ? `${availableTechnicians} available` : "Inactive"}
          </span>

          <div className="absolute -bottom-[30px] left-5 z-10 flex size-[60px] items-center justify-center rounded-2xl border-4 border-card bg-primary text-primary-foreground">
            <Wrench className="size-7" aria-hidden />
          </div>
        </div>

        {/* details */}
        <div className="flex flex-1 flex-col gap-3.5 px-5 pb-5 pt-11">
          <h3 className="line-clamp-1 text-xl font-bold">{category.name}</h3>

          <p className="line-clamp-2 min-h-[42px] text-sm leading-normal text-muted-foreground">
            {category.description}
          </p>

          <div className="mt-auto grid grid-cols-2 divide-x divide-border rounded-xl bg-muted">
            <div className="px-3.5 py-3">
              <span className="flex items-center gap-[7px] text-[16px] font-bold">
                <Clock className="size-[18px] shrink-0 text-primary" aria-hidden />
                {formatDuration(category.duration)}
              </span>
              <span className="mt-0.5 block text-xs text-muted-foreground">duration</span>
            </div>
            <div className="px-3.5 py-3">
              <span className="flex items-center gap-[7px] text-[16px] font-bold">
                <UsersRound
                  className="size-[18px] shrink-0 text-primary"
                  aria-hidden
                />
                {uniqueTechnicians.length}
              </span>
              <span className="mt-0.5 block text-xs text-muted-foreground">
                {uniqueTechnicians.length === 1 ? "technician" : "technicians"}
              </span>
            </div>
          </div>

          {/* <Link
          href={`/category/details?id=${category.id}`}
          className="group inline-flex h-9 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          aria-label={`View details for ${category.name}`}
        >
          View details
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link> */}
          <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[#1f1a17] dark:bg-foreground py-2.5 text-xs font-semibold text-white dark:text-background transition-colors group-hover:bg-primary dark:group-hover:bg-primary dark:group-hover:text-white">
            View details
            <ArrowRight className="size-3.5" aria-hidden />
          </div>
        </div>
      </article>
    </Link>
  );
};

export default PublicCategoryCard;