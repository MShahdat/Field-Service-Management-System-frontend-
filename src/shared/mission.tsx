import Link from "next/link";

const points = [
  { title: "Verified people", body: "Background checks, skills reviews and manager approval come before the first job." },
  { title: "Visible work", body: "Every booking moves from Pending to Completed, with work-order history." },
  { title: "Local and on time", body: "Region-based matching pairs you with nearby pros." },
];

const Mission = () => {
  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 sm:py-24">
        <div>
          <h1 className="text-lg font-semibold text-primary">Our mission</h1>
          <p className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight lg:text-5xl">
            Make every home service dependable.
          </p>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            With verified technicians and a booking you can follow from request to completion.
          </p>
        </div>

        <div className="mx-auto aspect-[6/7] w-full max-w-sm overflow-hidden rounded-t-[300px] rounded-b-3xl">
          <svg role="img" aria-label="A technician with a toolbox outside a home" viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" className="block size-full">
            <rect x="0" y="0" width="600" height="700" rx="0" fill="#FDF0F1" />
            <circle cx="470" cy="130" r="60" fill="#F4C9CD" />
            <path d="M40 330L230 180L420 330z" fill="#140A0B" stroke="none" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="75" y="330" width="310" height="310" rx="0" fill="#fff" />
            <rect x="115" y="380" width="90" height="90" rx="8" fill="#F4C9CD" />
            <rect x="250" y="440" width="90" height="200" rx="8" fill="#B5121F" />
            <rect x="0" y="640" width="600" height="60" rx="0" fill="#140A0B" />
            <path d="M340 640V460q10-75 90-75t90 75v180z" fill="#B5121F" stroke="none" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="430" cy="310" r="58" fill="#E7AE8A" />
            <path d="M364 298q4-70 66-70t66 70z" fill="#140A0B" stroke="none" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="356" y="294" width="148" height="14" rx="7" fill="#140A0B" />
            <rect x="450" y="440" width="50" height="34" rx="6" fill="#fff" />
            <path d="M515 520h60v70h-60zM530 520v-18h30v18" fill="#fff" stroke="#140A0B" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </section>

      <section className="bg-primary/5 py-16 dark:bg-primary/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight">How we do it</h2>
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
          href="/vision"
          className="inline-flex min-h-11 items-center rounded-full bg-white px-7 font-semibold text-red-700 outline-none transition-colors hover:bg-red-50 focus-visible:ring-2 focus-visible:ring-ring"
        >
          Read our vision
        </Link>
      </section>
    </div>
  );
};

export default Mission;