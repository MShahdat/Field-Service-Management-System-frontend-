import { useGetPublicStats } from '@/hooks';
import { PublicAnalytics } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';


const Stats = () => {
  const { data, isPending } = useGetPublicStats();

  if (isPending) {
    return (
      <section className="border-y border-border bg-secondary/10" aria-label="Loading statistics">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-4 divide-x divide-border">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="px-4 py-7 sm:py-11 text-center">
              <Skeleton className="mx-auto h-8 w-20 sm:h-9 sm:w-24" />
              <Skeleton className="mx-auto mt-2 h-3 w-24 sm:w-28" />
            </div>
          ))}
        </dl>
      </section>
    );
  }

  if (!data.success) {
    return <p>No stats found</p>
  }

  const analytics: PublicAnalytics = data?.data;

  const avgRating = Number(analytics?.totalAvgRating);

  const stats = [
    {
      label: "Verified technicians",
      value: `${analytics?.totalCompletedServices ?? 0}`,
    },
    { label: "Service categories", value: `${analytics?.totalCategory ?? 0}` },
    { label: "Cities covered", value: `${analytics?.totalRegion ?? 0}` },
    { label: "Avg. rating", value: `${avgRating.toFixed(2) ?? "0.00"}/5` },
  ];

  return (
    <div className=''>
      <section className="border-y border-border bg-card">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-4 divide-x divide-border">
          {stats.map((s) => (
            <div key={s.label} className="px-4 py-7 sm:py-11 text-center">
              <dd className="text-2xl sm:text-3xl font-semibold tabular-nums">
                {s.value}
              </dd>
              <dt className="mt-1.5 text-xs uppercase tracking-wide text-muted-foreground">
                {s.label}
              </dt>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
};

export default Stats;