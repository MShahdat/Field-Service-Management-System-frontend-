"use client";

import {
  ArrowRight,
  CalendarDays,
  Clock,
  Home,
  Hourglass,
  MapPin,
  Wrench,
  X,
  XCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import ProfileAvater from "@/shared/avater";
import type { ServiceRequest } from "@/types";
import { badgeText, getFallbackText } from "@/utils";
import { formatClock, formatServiceDate } from "./details-util";

type Props = {
  service: ServiceRequest;
  route: string;
};

// statuses not listed here use the amber "in progress" style
const STATUS_STYLE: Record<string, string> = {
  COMPLETED: "bg-emerald-50 text-emerald-700",
  REJECTED: "bg-red-50 text-red-700",
  CANCELLED: "bg-neutral-100 text-neutral-600",
};

/* route from the technician (left) to the customer's home (right) */
function Journey({ service }: { service: ServiceRequest }) {
  const technician = service.workOrders?.technician;
  const rejected = service.status === "REJECTED";
  const active = Boolean(technician) && !rejected;
  const node =
    "absolute flex size-[46px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white text-white";

  return (
    <div className="dark relative h-36 shrink-0">
      <svg
        aria-hidden
        viewBox="0 0 370 130"
        preserveAspectRatio="none"
        className={`size-full ${active ? "text-sidebar-primary" : "text-muted-foreground"}`}
      >
        <path
          d="M42 92C110 20 200 140 318 54"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="7 7"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* technician */}
      <span className={`${node} left-[11.35%] top-[70.8%] overflow-hidden bg-neutral-600`}>
        {rejected ? (
          <X className="size-5" aria-hidden />
        ) : technician ? (
          <Avatar className="size-full after:hidden">
            <AvatarImage
              src={technician.user.profileImg ?? ""}
              alt={technician.user.name}
              className="object-cover"
            />
            <AvatarFallback className="bg-neutral-600 text-xs font-bold text-white">
              {getFallbackText(technician.user.name)}
            </AvatarFallback>
          </Avatar>
        ) : (
          <span className="text-sm font-bold">?</span>
        )}
      </span>

      {/* customer home */}
      <span className={`${node} left-[85.95%] top-[41.5%] bg-[#c10007]`}>
        <Home className="size-5" aria-hidden />
      </span>
    </div>
  );
}

const MyServiceCard = ({ service, route }: Props) => {
  const router = useRouter();
  const params = new URLSearchParams({ id: service.id });
  const technician = service.workOrders?.technician;
  const address = [service.address?.street, service.address?.city]
    .filter(Boolean)
    .join(", ");

  return (
    <article className="h-full rounded-3xl shadow-xl shadow-black/10 dark:shadow-black/40 transition-transform duration-300 hover:-translate-y-1">
      <div className="relative flex h-full flex-col overflow-hidden rounded-3xl dark:border dark:border-border">
        <div className="dark absolute inset-0 bg-linear-to-bl from-background to-primary" aria-hidden />
        <Journey service={service} />

        <span
          className={`absolute left-3.5 top-3.5 flex items-center gap-1.5 rounded-full px-[11px] py-[5px] text-xs font-bold ${STATUS_STYLE[service.status] ?? "bg-amber-50 text-amber-800"
            }`}
        >
          <span className="size-1.5 rounded-full bg-current" aria-hidden />
          {badgeText(service.status)}
        </span>

        {/* details sheet */}
        <div className="relative -mt-3.5 flex flex-1 flex-col gap-3.5 rounded-t-[20px] bg-card p-5 text-card-foreground dark:border-t dark:border-border">
          <div className="flex items-center gap-2.5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-[14px] bg-primary/10 text-primary dark:bg-sidebar-primary/15 dark:text-sidebar-primary">
              <Wrench className="size-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">
                {service.category?.name ?? "Service"}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {service.address?.city}
              </p>
            </div>
          </div>

          <h3 className="line-clamp-2 text-[19px] font-bold leading-snug">
            {service.title || "Title of this service"}
          </h3>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-muted p-3 text-[13px] font-bold">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="size-[18px] text-primary dark:text-sidebar-primary" aria-hidden />
              {formatServiceDate(service.servicingDate)}
            </span>
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <Clock className="size-[18px] text-primary dark:text-sidebar-primary" aria-hidden />
              {formatClock(service.preferredStartTime)} –{" "}
              {formatClock(service.preferredEndTime)}
            </span>
          </div>

          {address && (
            <p className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
              <MapPin className="size-[15px] shrink-0" aria-hidden />
              <span className="truncate">{address}</span>
            </p>
          )}

          <div className="mt-auto">
            {service.status === "REJECTED" ? (
              <div className="flex min-h-[66px] items-center gap-3 rounded-[14px] border border-destructive/25 bg-destructive/10 px-3.5 py-2.5 text-destructive">
                <XCircle className="size-5 shrink-0" aria-hidden />
                <div className="min-w-0">
                  <p className="text-sm font-bold">Why it was rejected</p>
                  <p className="line-clamp-2 text-xs">
                    {service.rejectionReason ?? "No reason was provided."}
                  </p>
                </div>
              </div>
            ) : technician ? (
              <div className="flex min-h-[66px] items-center gap-3 rounded-[14px] bg-muted px-3.5 py-2.5">
                <ProfileAvater
                  name={technician.user.name}
                  imageUrl={technician.user.profileImg}
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">{technician.user.name}</p>
                  <p className="text-xs text-muted-foreground">Your technician</p>
                </div>
              </div>
            ) : (
              <div className="flex min-h-[66px] items-center gap-3 rounded-[14px] border border-dashed border-amber-500 bg-amber-500/5 px-3.5 py-2.5">
                <Hourglass className="size-[22px] shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
                <div className="min-w-0">
                  <p className="text-sm font-bold">Technician not assigned yet</p>
                  <p className="text-xs text-muted-foreground">
                    A technician will be assigned after review.
                  </p>
                </div>
              </div>
            )}
          </div>

          <Button
            type="button"
            onClick={() => {
              router.replace(`${route}/details?${params.toString()}`);
              router.refresh();
            }}
            className="h-9 w-full rounded-xl font-semibold"
          >
            View details <ArrowRight aria-hidden />
          </Button>
        </div>
      </div>
    </article>
  );
};

export default MyServiceCard;