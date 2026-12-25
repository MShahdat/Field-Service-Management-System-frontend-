import Link from "next/link";

const points = [
  { title: "For homeowners", body: "You know who is coming, when, and where the job stands." },
  { title: "For technicians", body: "Skilled work brings steady local jobs and dependable payouts." },
  { title: "For managers", body: "Every region has clear oversight and consistent quality." },
];

const Vision = () => {
  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 sm:py-24">
        <div>
          <h1 className="text-lg font-semibold text-primary">Our vision</h1>
          <p className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight lg:text-5xl">
            Calling for a repair should feel certain.
          </p>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            We want a Bangladesh where getting help at home is as reliable as switching on a light.
          </p>
        </div>

        <div className="md:order-first aspect-[6/7] mx-auto w-full max-w-sm overflow-hidden rounded-3xl">
          <svg role="img" aria-label="A map showing a technician on the way" viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" className="block size-full">
            <rect x="0" y="0" width="600" height="700" rx="0" fill="#F6ECEC" />
            <path d="M-20 170L620 250" fill="none" stroke="#fff" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M-20 500L620 420" fill="none" stroke="#fff" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M170 -20L120 720" fill="none" stroke="#fff" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M420 -20L470 720" fill="none" stroke="#fff" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M130 560C150 400 300 470 300 330S420 250 440 190" fill="none" stroke="#B5121F" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="14 14" />
            <path d="M130 570c-45-48-45-95 0-95s45 47 0 95z" fill="#140A0B" stroke="none" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="130" cy="508" r="14" fill="#fff" />
            <path d="M445 195c-45-48-45-95 0-95s45 47 0 95z" fill="#B5121F" stroke="none" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="445" cy="133" r="14" fill="#fff" />
            <rect x="250" y="315" width="110" height="60" rx="14" fill="#B5121F" />
            <rect x="360" y="335" width="40" height="40" rx="10" fill="#B5121F" />
            <circle cx="280" cy="378" r="17" fill="#140A0B" />
            <circle cx="372" cy="378" r="17" fill="#140A0B" />
            <rect x="80" y="610" width="440" height="70" rx="18" fill="#fff" />
            <circle cx="120" cy="645" r="16" fill="#B5121F" />
            <text x="150" y="653" fontSize="22" fontWeight="700" fill="#140A0B">FieldDesk</text>
          </svg>
        </div>
      </section>

      <section className="bg-primary/5 py-16 dark:bg-primary/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight">What that future looks like</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {points.map((point) => (
              <li key={point.title} className="rounded-[20px] border-b-[6px] border-primary bg-card p-7">
                <h3 className="text-xl font-semibold">{point.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{point.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-neutral-950 px-4 py-12 text-center">
        <Link
          href="/mission"
          className="inline-flex min-h-11 items-center rounded-full bg-white px-7 font-semibold text-red-700 outline-none transition-colors hover:bg-red-50 focus-visible:ring-2 focus-visible:ring-ring"
        >
          Read our mission
        </Link>
      </section>
    </div>
  );
};

export default Vision;