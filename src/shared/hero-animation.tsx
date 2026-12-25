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

type FlowStep = { label: string; caption: string; icon: LucideIcon };

const STEPS: FlowStep[] = [
  { label: "Request", caption: "Request sent: leak under the sink", icon: ClipboardList },
  { label: "Assign", caption: "Technician assigned", icon: UserCheck },
  { label: "Start", caption: "Work in progress", icon: Wrench },
  { label: "Report", caption: "Report uploaded", icon: FileCheck2 },
  { label: "Pay", caption: "Paid and rated", icon: CreditCard },
];

const TOTAL = STEPS.length;

// The van needs about 3.5s to arrive and leave, so keep this at 3500 or more.
const STEP_MS = 4200;

// Skyline behind the house. It overflows the viewBox to fill the hero.
const HEIGHTS = [190, 260, 150, 300, 210, 120, 280, 170, 240, 200, 310, 160];
const CITY = Array.from({ length: 34 }, (_, i) => ({
  x: -900 + i * 72,
  h: HEIGHTS[i % HEIGHTS.length],
}));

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

/** Fixed night palette, so the scene looks the same in light and dark mode. */
const CSS = `
.fd-win{fill:url(#fd-glass);opacity:.75;transition:opacity 1s}
.fd-house[data-step="4"] .fd-win{opacity:1}
.fd-glow{fill:url(#fd-light);opacity:.3;transition:opacity 1s}
.fd-house[data-step="4"] .fd-glow{opacity:1}
.fd-twinkle{animation:fd-tw 2.8s infinite alternate}

.fd-tree{transform-box:fill-box;transform-origin:50% 100%;animation:fd-sway 4s infinite alternate ease-in-out}
@keyframes fd-sway{from{transform:rotate(-2deg)}to{transform:rotate(2deg)}}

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
.fd-jt{fill:#c10d18;transition:fill .6s}
.fd-house[data-step="3"] .fd-jt,.fd-house[data-step="4"] .fd-jt{fill:#16a34a}

.fd-van{transform:translateX(-190px);transition:transform 1.5s cubic-bezier(.3,.7,.3,1)}
.fd-wheel{transform-box:fill-box;transform-origin:center;transition:transform 1.5s cubic-bezier(.3,.7,.3,1)}
.fd-beam{opacity:0;transition:opacity .4s}
.fd-house[data-step="1"] .fd-van,.fd-house[data-step="2"] .fd-van,.fd-house[data-step="3"] .fd-van{transform:none}
.fd-house[data-step="1"] .fd-wheel,.fd-house[data-step="2"] .fd-wheel,.fd-house[data-step="3"] .fd-wheel{transform:rotate(1080deg)}
.fd-house[data-step="1"] .fd-beam{opacity:.55}
.fd-house[data-step="4"] .fd-van,.fd-house[data-step="4"] .fd-wheel{transition-delay:2s}

.fd-tech{opacity:0;transition:transform 1.8s ease-in-out,opacity .4s}
.fd-house[data-step="1"] .fd-tech{opacity:1;transition-delay:1.2s,1.2s}
.fd-house[data-step="2"] .fd-tech,.fd-house[data-step="3"] .fd-tech{opacity:1;transform:translateX(204px)}
.fd-house[data-step="4"] .fd-tech{transform:none;opacity:0;transition:transform 1.6s ease-in-out,opacity .3s 1.6s}
.fd-house[data-step="2"] .fd-bob,.fd-house[data-step="4"] .fd-bob{animation:fd-bob .3s 6 alternate ease-in-out}
@keyframes fd-bob{to{transform:translateY(-4px)}}
.fd-wr{opacity:0;transform-origin:122px 392px}
.fd-house[data-step="2"] .fd-wr{opacity:1;animation:fd-tap .5s infinite alternate ease-in-out}
@keyframes fd-tap{to{transform:rotate(-35deg)}}
.fd-spk{fill:#ffd36b;opacity:0;transform-box:fill-box;transform-origin:center}
.fd-house[data-step="2"] .fd-spk{animation:fd-tw .6s 1.6s infinite alternate}
@keyframes fd-tw{from{opacity:.15;transform:scale(.6)}to{opacity:1;transform:scale(1)}}

.fd-card{opacity:0;transform:translateY(14px);transition:all .6s}
.fd-house[data-step="3"] .fd-rep,.fd-house[data-step="4"] .fd-pay{opacity:1;transform:none}

@media (prefers-reduced-motion:reduce){
  .fd-house *{animation:none!important;transition:none!important}
}
`;

/** Request -> Assign -> Start -> Report -> Pay. Visitors can tap a step. */
export function ServiceFlowAnimation({ className }: { className?: string }) {
  const reducedMotion = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const [restart, setRestart] = useState(0); // resets the timer after a manual pick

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
    <div className={cn("relative mx-auto w-full max-w-xl select-none", className)}>
      <style>{CSS}</style>

      <div
        aria-hidden
        className="absolute left-0 top-0 z-10 flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-neutral-950 shadow-lg sm:text-sm"
      >
        <span className="size-2 rounded-full bg-red-700 motion-safe:animate-pulse" />
        {caption}
      </div>

      <svg
        viewBox="0 0 620 440"
        role="img"
        aria-label="A home at night showing the service flow: a leak is reported, a technician arrives, fixes it, uploads a report and gets paid."
        className="fd-house block h-auto w-full overflow-visible"
        data-step={step}
      >
        <defs>
          <linearGradient id="fd-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff7f5" />
            <stop offset="1" stopColor="#ebd5d2" />
          </linearGradient>
          <linearGradient id="fd-roof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d5222e" />
            <stop offset="1" stopColor="#8a0a13" />
          </linearGradient>
          <linearGradient id="fd-glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe3a3" />
            <stop offset="1" stopColor="#e8934a" />
          </linearGradient>
          <radialGradient id="fd-light">
            <stop offset="0" stopColor="#ffd27a" stopOpacity="0.75" />
            <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Skyline */}
        {CITY.map(({ x, h }, i) => (
          <g key={x}>
            <rect x={x} y={420 - h} width="62" height={h} rx="3" fill="#6e0a13" />
            {i % 2 === 0 && (
              <rect
                x={x + 14}
                y={440 - h}
                width="9"
                height="12"
                fill="#ffc85c"
                className="fd-twinkle"
                style={{ animationDelay: `${(i % 5) * 0.6}s` }}
              />
            )}
          </g>
        ))}

        {/* Trees */}
        {[52, 596].map((x) => (
          <g key={x} className="fd-tree">
            <rect x={x - 4} y="360" width="8" height="60" fill="#3a2016" />
            <circle cx={x} cy="345" r="30" fill="#1f3d2c" />
            <circle cx={x - 10} cy="335" r="18" fill="#2a5039" />
          </g>
        ))}

        {/* Ground */}
        <rect x="-2000" y="420" width="4600" height="600" fill="#2b1013" />
        <ellipse cx="340" cy="423" rx="250" ry="9" fill="#000" opacity="0.3" />

        {/* House */}
        <g transform="translate(60 0)">
          <rect x="90" y="110" width="380" height="310" fill="url(#fd-wall)" />
          <path d="M280 110V420M90 250H470" stroke="#d3b9b6" strokeWidth="6" />
          <rect x="404" y="40" width="24" height="56" fill="#8d4b3c" />
          <polygon points="66,112 280,30 494,112" fill="url(#fd-roof)" />
          <rect x="66" y="110" width="428" height="9" fill="#5e060d" />

          {/* Windows */}
          {[
            { x: 205, y: 140, w: 50 },
            { x: 405, y: 140, w: 50 },
            { x: 330, y: 280, w: 60 },
          ].map(({ x, y, w }) => (
            <g key={`${x}-${y}`}>
              <circle className="fd-glow" cx={x + w / 2} cy={y + 25} r="62" />
              <rect x={x - 4} y={y - 4} width={w + 8} height="58" rx="3" fill="#fff" />
              <rect className="fd-win" x={x} y={y} width={w} height="50" />
              <path d={`M${x + w / 2} ${y}v50M${x} ${y + 25}h${w}`} stroke="#fff" strokeWidth="3" />
            </g>
          ))}

          {/* Furniture */}
          <rect x="110" y="212" width="110" height="28" rx="4" fill="#b8a6a6" />
          <rect x="114" y="198" width="36" height="14" rx="5" fill="#fff" />
          <rect x="300" y="208" width="110" height="34" rx="16" fill="#fff" stroke="#c9b4b4" strokeWidth="3" />
          <rect x="330" y="374" width="110" height="46" rx="14" fill="#8a2a32" />
          <line x1="455" y1="340" x2="455" y2="420" stroke="#4a3336" strokeWidth="3" />
          <polygon points="443,340 467,340 462,322 448,322" fill="#ffc85c" />

          {/* Kitchen */}
          <rect x="120" y="342" width="110" height="78" fill="#d9c6c4" />
          <rect x="112" y="330" width="126" height="12" rx="2" fill="#3a2427" />
          <path d="M175 330V304H192" fill="none" stroke="#3a2427" strokeWidth="5" strokeLinecap="round" />
          <path d="M175 342V396H215" fill="none" stroke="#7d8b99" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <circle className="fd-jt" cx="175" cy="396" r="7" />
          <ellipse className="fd-pud" cx="175" cy="418" rx="34" ry="5" />
          <circle className="fd-drip" cx="175" cy="404" r="3.5" />

          {/* Leak alert */}
          <g className="fd-alert">
            <circle className="fd-ping" cx="150" cy="292" r="13" fill="#c10d18" />
            <circle cx="150" cy="292" r="13" fill="#c10d18" />
            <text x="150" y="298" textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff">!</text>
          </g>

          {/* Door */}
          <rect x="80" y="344" width="18" height="76" rx="2" fill="#7c0b14" />
        </g>

        {/* Sparks while the technician works */}
        <circle className="fd-spk" cx="236" cy="390" r="4" />
        <circle className="fd-spk" cx="247" cy="404" r="3" />
        <circle className="fd-spk" cx="228" cy="407" r="2.5" />

        {/* Van */}
        <g className="fd-van">
          <path className="fd-beam" d="M90 401L170 385V420H90z" fill="#ffe3a3" />
          <rect x="6" y="380" width="62" height="34" rx="6" fill="#f7f7f7" />
          <rect x="6" y="396" width="62" height="6" fill="#c10d18" />
          <path d="M66 390h16l12 12v12H66z" fill="#f7f7f7" />
          <path d="M72 393h9l8 9H72z" fill="#7fa9c4" />
          {[26, 78].map((x) => (
            <g key={x} className="fd-wheel">
              <circle cx={x} cy="414" r="9" fill="#141414" />
              <path d={`M${x} 414v-6M${x} 414l5 3M${x} 414l-5 3`} stroke="#b9bec4" strokeWidth="2" />
            </g>
          ))}
        </g>

        {/* Technician */}
        <g className="fd-tech">
          <g className="fd-bob">
            <rect x="98" y="382" width="20" height="38" rx="8" fill="#c10d18" />
            <circle cx="108" cy="372" r="10" fill="#d9a07c" />
            <path d="M95 371a13 13 0 0 1 26 0z" fill="#f6b82e" />
            <rect x="116" y="398" width="11" height="15" rx="3" fill="#2b2b2e" />
            <g className="fd-wr">
              <line x1="122" y1="392" x2="138" y2="376" stroke="#2b2b2e" strokeWidth="4" strokeLinecap="round" />
              <circle cx="139" cy="375" r="5" fill="none" stroke="#2b2b2e" strokeWidth="3" />
            </g>
          </g>
        </g>

        {/* Report card */}
        <g className="fd-card fd-rep">
          <rect x="420" y="262" width="166" height="110" rx="14" fill="#fff" />
          <text x="436" y="290" fontSize="15" fontWeight="700" fill="#140a0b">Job report</text>
          <rect x="436" y="302" width="120" height="6" rx="3" fill="#e8dadc" />
          <rect x="436" y="316" width="90" height="6" rx="3" fill="#e8dadc" />
          <circle cx="444" cy="348" r="9" fill="#16a34a" />
          <path d="M439 348l4 4 7-8" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <text x="460" y="353" fontSize="13" fontWeight="600" fill="#140a0b">Leak fixed</text>
        </g>

        {/* Payment card */}
        <g className="fd-card fd-pay">
          <rect x="420" y="262" width="166" height="110" rx="14" fill="#fff" />
          <circle cx="503" cy="300" r="22" fill="#16a34a" />
          <path d="M493 300l7 7 13-15" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <text x="503" y="343" textAnchor="middle" fontSize="15" fontWeight="700" fill="#140a0b">Payment complete</text>
          <text x="503" y="364" textAnchor="middle" fontSize="15" fill="#f59e0b">★★★★★</text>
        </g>
      </svg>

      <p className="sr-only" aria-live="polite">
        {caption}
      </p>

      {/* Step picker */}
      <ol className="relative mt-2 grid grid-cols-5 gap-1 rounded-2xl bg-white/95 p-2 shadow-xl">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          const active = i === step;
          return (
            <li key={s.label}>
              <button
                type="button"
                onClick={() => select(i)}
                aria-pressed={active}
                aria-label={`${s.label}: ${s.caption}`}
                className={cn(
                  "relative flex min-h-10 w-full items-center justify-center gap-1.5 overflow-hidden rounded-xl px-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 sm:text-sm",
                  active
                    ? "bg-red-700 text-white"
                    : i < step
                      ? "bg-red-50 text-neutral-950"
                      : "text-neutral-600 hover:text-neutral-950",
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