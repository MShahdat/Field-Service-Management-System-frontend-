"use client";

import {
  ClipboardList,
  CreditCard,
  FileCheck2,
  type LucideIcon,
  UserCheck,
  Wrench,
} from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type FlowStep = {
  label: string;
  caption: string;
  icon: LucideIcon;
};

const STEPS: FlowStep[] = [
  { label: "Request", caption: "Request sent: leak under the sink", icon: ClipboardList },
  { label: "Assign", caption: "Technician assigned", icon: UserCheck },
  { label: "Start", caption: "Work in progress", icon: Wrench },
  { label: "Report", caption: "Report uploaded", icon: FileCheck2 },
  { label: "Pay", caption: "Paid and rated", icon: CreditCard },
];

const TOTAL = STEPS.length;

// Time spent on each step (ms). The van needs about 3.5s to arrive and leave,
// so keep this at 3500 or more.
const STEP_MS = 4200;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/**
 * All colors come from your shadcn tokens (--primary, --card, --muted,
 * --foreground, --background), so light and dark mode work with no extra code.
 * Classes are prefixed with "fd-" to avoid clashing with Tailwind.
 * The story is driven by data-step on the root element (0 to 4).
 */
const CSS = `
.fd-house .fd-w{stroke:var(--foreground);stroke-width:3;stroke-linejoin:round}
.fd-room{fill:var(--card)}
.fd-cab{fill:var(--muted)}
.fd-sofa{fill:color-mix(in oklch,var(--foreground) 22%,var(--card))}
.fd-roof{fill:var(--primary)}
.fd-win{fill:color-mix(in oklch,#7cc0f0 40%,var(--card));transition:fill 1s}
.fd-house[data-step="4"] .fd-win{fill:#ffd36b}
.fd-glow{fill:#ffd36b;opacity:0;transition:opacity 1s}
.fd-house[data-step="4"] .fd-glow{opacity:.45}

.fd-alert{opacity:0;transition:opacity .4s}
.fd-house[data-step="0"] .fd-alert{opacity:1}
.fd-ping{transform-origin:150px 292px;animation:fd-ping 1.5s infinite}
@keyframes fd-ping{from{transform:scale(1);opacity:.7}to{transform:scale(2.4);opacity:0}}

.fd-drip{fill:#4aa3e8;animation:fd-drip 1.1s infinite ease-in}
.fd-house[data-step="2"] .fd-drip{animation-duration:2.4s}
.fd-house[data-step="3"] .fd-drip,.fd-house[data-step="4"] .fd-drip{opacity:0}
@keyframes fd-drip{0%{transform:translateY(0);opacity:1}85%{transform:translateY(16px);opacity:1}100%{transform:translateY(18px);opacity:0}}
.fd-pud{fill:#4aa3e8;opacity:.8;transform-origin:175px 418px;transition:all 1s}
.fd-house[data-step="2"] .fd-pud{opacity:.5;transform:scaleX(.6)}
.fd-house[data-step="3"] .fd-pud,.fd-house[data-step="4"] .fd-pud{opacity:0;transform:scaleX(0)}
.fd-jt{fill:var(--primary);transition:fill .6s}
.fd-house[data-step="3"] .fd-jt,.fd-house[data-step="4"] .fd-jt{fill:#16a34a}

.fd-van{transform:translateX(-170px);transition:transform 1.5s cubic-bezier(.3,.7,.3,1)}
.fd-house[data-step="1"] .fd-van,.fd-house[data-step="2"] .fd-van,.fd-house[data-step="3"] .fd-van{transform:none}
.fd-house[data-step="4"] .fd-van{transform:translateX(-170px);transition-delay:2s}
.fd-tech{opacity:0;transition:transform 1.8s ease-in-out,opacity .4s}
.fd-house[data-step="1"] .fd-tech{opacity:1;transition-delay:1.2s,1.2s}
.fd-house[data-step="2"] .fd-tech,.fd-house[data-step="3"] .fd-tech{opacity:1;transform:translateX(204px)}
.fd-house[data-step="4"] .fd-tech{transform:none;opacity:0;transition:transform 1.6s ease-in-out,opacity .3s 1.6s}
.fd-wr{opacity:0;transform-origin:122px 392px}
.fd-house[data-step="2"] .fd-wr{opacity:1;animation:fd-tap .5s infinite alternate ease-in-out}
@keyframes fd-tap{to{transform:rotate(-35deg)}}
.fd-spk{fill:#ffd36b;opacity:0;transform-box:fill-box;transform-origin:center}
.fd-house[data-step="2"] .fd-spk{animation:fd-tw .6s infinite alternate}
.fd-house[data-step="2"] .fd-spk+.fd-spk{animation-delay:.25s}
@keyframes fd-tw{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:scale(1)}}

.fd-card{opacity:0;transform:translateY(14px);transition:all .6s}
.fd-house[data-step="3"] .fd-rep,.fd-house[data-step="4"] .fd-pay{opacity:1;transform:none}

@media (prefers-reduced-motion:reduce){
  .fd-house *{animation:none!important;transition:none!important}
}
`;

/**
 * Looping "cutaway house" story of the full service flow:
 * Request -> Assign -> Start -> Report -> Pay.
 * Visitors can also tap a step to jump to it.
 */
export function ServiceFlowAnimation({ className }: { className?: string }) {
  const reducedMotion = usePrefersReducedMotion();
  const [step, setStep] = useState(0); // 0 to 4
  const [restart, setRestart] = useState(0); // bump to reset the timer after a manual pick

  useEffect(() => {
    if (reducedMotion) {
      setStep(TOTAL - 1);
      return;
    }
    const timer = setTimeout(() => setStep((s) => (s + 1) % TOTAL), STEP_MS);
    return () => clearTimeout(timer);
  }, [step, restart, reducedMotion]);

  const select = (i: number) => {
    setStep(i);
    setRestart((n) => n + 1);
  };

  const caption = STEPS[step].caption;

  return (
    <div
      className={cn("relative mx-auto w-full max-w-xl select-none", className)}
    >
      <style>{CSS}</style>

      <div className="relative">
        {/* Status chip */}
        <div
          aria-hidden
          className="absolute left-0 top-0 z-10 flex items-center gap-2 rounded-full border border-primary/20 bg-card px-3 py-1.5 text-xs font-medium shadow-sm sm:text-sm"
        >
          <span className="size-2 rounded-full bg-primary motion-safe:animate-pulse" />
          {caption}
        </div>

        <svg
          viewBox="0 0 620 470"
          role="img"
          aria-label="A cutaway home showing the service flow: a leak is reported, a technician arrives, fixes it, uploads a report and gets paid."
          className="fd-house block h-auto w-full overflow-visible"
          data-step={step}
        >
          {/* Ground */}
          <rect
            x="0"
            y="420"
            width="620"
            height="50"
            fill="color-mix(in oklch, var(--foreground) 8%, var(--background))"
          />
          <line x1="0" y1="420" x2="620" y2="420" className="fd-w" />

          {/* House */}
          <g transform="translate(60 0)">
            {/* Rooms */}
            <rect className="fd-w fd-room" x="90" y="110" width="190" height="140" />
            <rect className="fd-w fd-room" x="280" y="110" width="190" height="140" />
            <rect className="fd-w fd-room" x="90" y="250" width="190" height="170" />
            <rect className="fd-w fd-room" x="280" y="250" width="190" height="170" />
            <polygon className="fd-w fd-roof" points="70,110 280,36 490,110" />

            {/* Windows */}
            <rect className="fd-w fd-win" x="205" y="140" width="50" height="50" />
            <rect className="fd-w fd-win" x="405" y="140" width="50" height="50" />
            <rect className="fd-w fd-win" x="330" y="280" width="60" height="50" />

            {/* Bedroom */}
            <rect className="fd-w fd-sofa" x="110" y="208" width="110" height="28" rx="4" />
            <rect className="fd-w fd-room" x="114" y="194" width="36" height="14" rx="5" />

            {/* Bathroom */}
            <rect className="fd-w fd-cab" x="300" y="206" width="110" height="32" rx="14" />

            {/* Living room */}
            <rect className="fd-w fd-sofa" x="330" y="370" width="110" height="50" rx="12" />
            <line className="fd-w" x1="455" y1="340" x2="455" y2="420" />
            <polygon className="fd-w" points="443,340 467,340 462,322 448,322" fill="#ffd36b" />
            <circle className="fd-glow" cx="455" cy="335" r="46" />

            {/* Kitchen */}
            <rect className="fd-w fd-cab" x="120" y="342" width="110" height="78" />
            <rect x="112" y="330" width="126" height="12" fill="var(--foreground)" />
            <path
              d="M175 330V304H192"
              fill="none"
              stroke="var(--foreground)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M175 342V396H215"
              fill="none"
              stroke="#7d8b99"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle className="fd-jt" cx="175" cy="396" r="7" />
            <ellipse className="fd-pud" cx="175" cy="418" rx="34" ry="5" />
            <circle className="fd-drip" cx="175" cy="404" r="3.5" />

            {/* Leak alert */}
            <g className="fd-alert">
              <circle className="fd-ping" cx="150" cy="292" r="13" fill="var(--primary)" />
              <circle cx="150" cy="292" r="13" fill="var(--primary)" />
              <text
                x="150"
                y="298"
                textAnchor="middle"
                fontSize="17"
                fontWeight="700"
                fill="var(--primary-foreground)"
              >
                !
              </text>
            </g>

            {/* Door */}
            <rect x="82" y="346" width="16" height="74" fill="color-mix(in oklch, var(--primary) 70%, black)" />
          </g>

          {/* Sparks while the technician works */}
          <g>
            <circle className="fd-spk" cx="236" cy="390" r="4" />
            <circle className="fd-spk" cx="246" cy="402" r="3" />
          </g>

          {/* Van */}
          <g className="fd-van">
            <rect className="fd-w fd-room" x="8" y="384" width="58" height="30" rx="5" />
            <rect x="8" y="396" width="58" height="5" fill="var(--primary)" />
            <path className="fd-w fd-room" d="M66 394h14l12 10v10H66z" />
            <circle cx="26" cy="416" r="8" fill="var(--foreground)" />
            <circle cx="78" cy="416" r="8" fill="var(--foreground)" />
          </g>

          {/* Technician */}
          <g className="fd-tech">
            <rect x="98" y="382" width="20" height="38" rx="8" fill="var(--primary)" />
            <circle cx="108" cy="372" r="10" fill="#f2c9a5" />
            <path
              d="M96 371a12 12 0 0 1 24 0z"
              fill="#ffd36b"
              stroke="var(--foreground)"
              strokeWidth="2"
            />
            <rect x="116" y="398" width="11" height="15" rx="3" fill="var(--foreground)" />
            <g className="fd-wr">
              <line
                x1="122"
                y1="392"
                x2="138"
                y2="376"
                stroke="var(--foreground)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle
                cx="139"
                cy="375"
                r="5"
                fill="none"
                stroke="var(--foreground)"
                strokeWidth="3"
              />
            </g>
          </g>

          {/* Report card */}
          <g className="fd-card fd-rep">
            <rect
              x="412"
              y="270"
              width="166"
              height="110"
              rx="14"
              fill="var(--card)"
              stroke="var(--foreground)"
              strokeWidth="2.5"
            />
            <text x="428" y="298" fontSize="15" fontWeight="700" fill="var(--foreground)">
              Job report
            </text>
            <rect x="428" y="310" width="120" height="6" rx="3" fill="var(--border)" />
            <rect x="428" y="324" width="90" height="6" rx="3" fill="var(--border)" />
            <circle cx="436" cy="356" r="9" fill="#16a34a" />
            <path
              d="M431 356l4 4 7-8"
              stroke="#fff"
              strokeWidth="2.4"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="452" y="361" fontSize="13" fontWeight="600" fill="var(--foreground)">
              Leak fixed
            </text>
          </g>

          {/* Payment card */}
          <g className="fd-card fd-pay">
            <rect
              x="412"
              y="270"
              width="166"
              height="110"
              rx="14"
              fill="var(--card)"
              stroke="var(--foreground)"
              strokeWidth="2.5"
            />
            <circle cx="495" cy="312" r="22" fill="#16a34a" />
            <path
              d="M485 312l7 7 13-15"
              stroke="#fff"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="495"
              y="358"
              textAnchor="middle"
              fontSize="15"
              fontWeight="700"
              fill="var(--foreground)"
            >
              Payment complete
            </text>
          </g>
        </svg>
      </div>

      {/* Screen readers get the current step announced */}
      <p className="sr-only" aria-live="polite">
        {caption}
      </p>

      {/* Step picker */}
      <ol className="mt-3 grid grid-cols-5 gap-1.5 sm:gap-2">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          const active = i === step;
          const done = i < step;
          return (
            <li key={s.label}>
              <button
                type="button"
                onClick={() => select(i)}
                aria-pressed={active}
                aria-label={`${s.label}: ${s.caption}`}
                className={cn(
                  "flex w-full items-center justify-center gap-1.5 rounded-lg border px-1.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : done
                      ? "border-foreground/40 bg-card text-foreground"
                      : "border-border bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-4 shrink-0" aria-hidden />
                <span className="hidden sm:inline">{s.label}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}