"use client";

import { MapPin, Star } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { ITechnician, ITechStatus } from "@/types";
import { badgeText, getFallbackText } from "@/utils";

type Props = {
  technician: ITechnician;
};

const STATUS_STYLE: Record<ITechStatus, { badge: string; dot: string }> = {
  AVAILABLE: {
    badge: "border-[#2f6b42] bg-[#12351f] text-[#86efac]",
    dot: "bg-[#4ade80]",
  },
  BUSY: {
    badge: "border-[#2f4f7a] bg-[#12253f] text-[#93c5fd]",
    dot: "bg-[#60a5fa]",
  },
  OFF_DUTY: {
    badge: "border-[#57534e] bg-[#292524] text-[#d6d3d1]",
    dot: "bg-[#a8a29e]",
  },
};

const getAvailabilityLabel = (technician: ITechnician) => {
  const availability = technician.availability ?? [];
  const recurring = availability.filter((slot) => slot.type === "RECURRING");
  const days = new Set(
    recurring
      .map((slot) => slot.dayOfWeek)
      .filter((day): day is number => day !== null),
  );

  if (days.size > 0) {
    return `${days.size} ${days.size === 1 ? "day" : "days"}/week`;
  }

  const specialDates = availability.filter(
    (slot) => slot.type === "ONE_OFF" && slot.date,
  ).length;

  if (specialDates > 0) {
    return `${specialDates} ${specialDates === 1 ? "date" : "dates"}`;
  }

  return "On request";
};

const statBox =
  "flex flex-1 flex-col items-center rounded-[10px] border border-[#e7e3e0] bg-[#f7f5f4] p-2.5 dark:border-[#3a3430] dark:bg-[#262220]";
const statValue =
  "flex items-center gap-1.5 text-[19px] font-bold leading-7 tabular-nums";
const muted = "text-[#6b635e] dark:text-[#a8a29e]";
const chip =
  "rounded-full border border-[#e7e3e0] bg-[#f7f5f4] px-[11px] py-[5px] text-[13px] dark:border-[#3a3430] dark:bg-[#262220]";
const notch = "absolute -top-3 size-[22px] rounded-full bg-background shadow-inner";

const TechnicianCard = ({ technician }: Props) => {
  const rating = Number(technician?.rating ?? 0);
  const regions = technician?.regions ?? [];
  const location =
    technician?.address?.city || regions[0]?.area || "Service area on request";
  const status = STATUS_STYLE[technician.status];

  return (
    <Link
      href={`/technician/details?id=${technician.id}`}
      className="group block h-full rounded-[20px] outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <article className="relative flex h-full flex-col overflow-hidden rounded-[20px] bg-white text-[#1c1917] shadow-[0_8px_24px_#0002] dark:bg-[#1c1917] dark:text-[#fafaf9]">
        {/* curved dark header */}
        <div
          className="relative h-[126px] shrink-0"
          style={{
            background:
              "radial-gradient(circle at 100% 0, #5c1f1f, #221e1c 60%)",
            borderRadius: "0 0 50% 50% / 0 0 34px 34px",
          }}
        >
          <span
            className={`absolute right-3.5 top-3.5 flex items-center gap-1.5 rounded-full border px-[11px] py-[5px] text-xs font-semibold ${status.badge}`}
          >
            <span className={`size-1.5 rounded-full ${status.dot}`} aria-hidden />
            {badgeText(technician.status)}
          </span>
        </div>

        <Avatar className="relative mx-auto -mt-[66px] size-32 border-4 border-white after:hidden">
          <AvatarImage
            src={technician?.user?.profileImg ?? ""}
            alt={technician?.user?.name}
            className="object-cover"
          />
          <AvatarFallback className="bg-[#2b2523] text-[42px] font-extrabold text-white">
            {getFallbackText(technician?.user?.name)}
          </AvatarFallback>
        </Avatar>

        <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-3">
          <div className="flex flex-col items-center gap-1">
            <h3 className="line-clamp-1 text-center text-[21px] font-bold">
              {technician?.user?.name}
            </h3>
            <p className={`flex max-w-full items-center gap-1 text-sm ${muted}`}>
              <MapPin
                className="size-3.5 shrink-0 text-[#b91c1c] dark:text-[#ff7b7b]"
                aria-hidden
              />
              <span className="truncate">{location}</span>
            </p>
          </div>

          <div className="flex gap-2.5">
            <div className={statBox}>
              <span className={statValue}>
                {rating > 0 && (
                  <Star
                    className="size-4 fill-[#f59e0b] text-[#f59e0b]"
                    aria-hidden
                  />
                )}
                {rating > 0 ? rating.toFixed(1) : "New"}
              </span>
              <span className={`text-xs ${muted}`}>rating</span>
            </div>
            <div className={statBox}>
              <span className={statValue}>{technician.jobsCompleted}</span>
              <span className={`text-xs ${muted}`}>jobs done</span>
            </div>
          </div>

          {/* ticket tear line with side notches */}
          <div className="relative my-0.5 mt-auto border-t-2 border-dashed border-[#e7e3e0] dark:border-[#3a3430]">
            <span className={`${notch} -left-[31px]`} aria-hidden />
            <span className={`${notch} -right-[31px]`} aria-hidden />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            <span className={chip}>
              {regions.length} service area{regions.length === 1 ? "" : "s"}
            </span>
            <span className={chip}>{getAvailabilityLabel(technician)}</span>
          </div>

          <div className="flex h-9 shrink-0 items-center justify-center rounded-full bg-[#b91c1c] text-sm font-semibold text-white transition-colors group-hover:bg-[#991b1b]">
            View full profile
          </div>
        </div>
      </article>
    </Link>
  );
};

export default TechnicianCard;