"use client";

import { ArrowRight, Check, Hourglass, Package, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import ProfileAvater from "@/shared/avater";
import PaymentBtn from "@/shared/payment.btn";
import type { IWorkOrder } from "@/types";
import { badgeText } from "@/utils";
import { formatClock, formatServiceDate } from "../services/details-util";

type Props = {
  order: IWorkOrder;
  route: string;
};

type Step = {
  label: string;
  state: "done" | "current" | "todo" | "stopped";
};

const getSteps = (order: IWorkOrder): Step[] => {
  const status = String(order.status);
  const stopped = status === "CANCELLED" || status === "REJECTED";
  const paid = order.payment?.status === "PAID";

  return [
    {
      label: stopped ? badgeText(order.status) : "Scheduled",
      state: stopped ? "stopped" : "done",
    },
    {
      label: status === "STARTED" ? "In progress" : "Completed",
      state:
        status === "COMPLETED" ? "done" : status === "STARTED" ? "current" : "todo",
    },
    { label: "Paid", state: paid ? "done" : "todo" },
  ];
};

const CIRCLE: Record<Step["state"], string> = {
  done: "bg-primary text-primary-foreground",
  current: "border-2 border-primary bg-card text-foreground",
  todo: "bg-muted text-muted-foreground",
  stopped: "bg-destructive text-white",
};

const OrderCard = ({ order, route }: Props) => {
  const router = useRouter();
  const params = new URLSearchParams({ id: order.id });
  const technician = order.technician;
  const paid = order.payment?.status === "PAID";
  const city = order.service?.address?.city;

  const isPayBtn =
    (order.status === "STARTED" || order.status === "COMPLETED") &&
    order.payment?.status === "UNPAID";

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card text-card-foreground shadow-lg shadow-black/10 transition-transform duration-300 hover:-translate-y-1 dark:shadow-black/40">
      <header className="dark flex min-h-[154px] flex-col gap-3 p-5 text-card-foreground bg-linear-to-tr from-card to-primary">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Package className="size-4 text-sidebar-primary" aria-hidden />
            <p className="font-mono text-[17px] font-bold">
              #{order.id.slice(0, 8).toUpperCase()}
            </p>
          </div>
          <span
            className={`rounded-full px-[11px] py-[5px] text-xs font-bold ${paid ? "bg-emerald-50 text-emerald-700" : "bg-amber-100 text-amber-800"
              }`}
          >
            {order.payment ? badgeText(order.payment.status) : "No payment"}
          </span>
        </div>

        <h3 className="line-clamp-2 text-[19px] font-bold leading-snug">
          {order.service?.title || "Service order"}
        </h3>

        <p className="truncate text-[13px] text-muted-foreground">
          {order.service?.category?.name ?? "Service"}
          {city ? ` · ${city}` : ""}
        </p>
      </header>

      <div className="flex flex-1 flex-col gap-4 p-5">
        {/* tracker */}
        <ol className="flex">
          {getSteps(order).map((step, i) => (
            <li
              key={i}
              aria-current={step.state === "current" ? "step" : undefined}
              className={`relative flex-1 text-center text-xs font-bold ${step.state === "todo" ? "text-muted-foreground" : "text-foreground"
                }`}
            >
              {i > 0 && (
                <span
                  aria-hidden
                  className={`absolute right-1/2 top-[14px] w-full border-t-[3px] ${step.state === "todo"
                    ? "border-dashed border-border"
                    : "border-primary"
                    }`}
                />
              )}
              <span
                className={`relative mx-auto mb-1.5 flex size-[30px] items-center justify-center rounded-full ${CIRCLE[step.state]}`}
              >
                {step.state === "done" ? (
                  <Check className="size-4" aria-hidden />
                ) : step.state === "stopped" ? (
                  <X className="size-4" aria-hidden />
                ) : (
                  i + 1
                )}
              </span>
              {step.label}
              <span className="sr-only">
                {step.state === "done" ? " (done)" : step.state === "todo" ? " (not yet)" : ""}
              </span>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap justify-between gap-2 rounded-xl bg-muted px-3.5 py-3 text-[13px] font-bold">
          <span>{formatServiceDate(order.servicingDate)}</span>
          <span className="whitespace-nowrap">
            {formatClock(order.service.preferredStartTime)} -{" "}
            {formatClock(order.service.preferredEndTime)}
          </span>
        </div>

        <div className="mt-auto flex min-h-[66px] items-center gap-3">
          {technician ? (
            <div className="flex min-h-[66px] w-full items-center gap-3 rounded-[14px] bg-muted px-3.5 py-2.5">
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
            <div className="flex min-h-[66px] w-full items-center gap-3 rounded-[14px] border border-dashed border-amber-500 bg-amber-500/5 px-3.5 py-2.5">
              <Hourglass
                className="size-[22px] shrink-0 text-amber-700 dark:text-amber-400"
                aria-hidden
              />
              <div className="min-w-0">
                <p className="text-sm font-bold">Technician not assigned yet</p>
                <p className="text-xs leading-snug text-muted-foreground">
                  A manager will assign one after reviewing your request.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          {isPayBtn && <PaymentBtn workOrderId={order.id} />}
          <Button
            type="button"
            className="h-9 flex-1 rounded-full font-semibold"
            onClick={() => router.replace(`${route}/details?${params.toString()}`)}
          >
            View details
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </div>
      </div>
    </article>
  );
};

export default OrderCard;