import type { ProjectVisualType } from '@/types/portfolio';
import { cn } from '@/lib/utils';

interface ProjectVisualProps {
  type: ProjectVisualType;
  className?: string;
}

export function ProjectVisual({ type, className }: ProjectVisualProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative h-44 w-full overflow-hidden border-b border-slate-900/8 dark:border-sky-200/10',
        className
      )}
    >
      {type === 'hiking' && <HikingVisual />}
      {type === 'hotel' && <HotelVisual />}
      {type === 'fpl' && <FplVisual />}
      {type === 'transit' && <TransitVisual />}
    </div>
  );
}

function HikingVisual() {
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-emerald-950 via-[#081C18] to-teal-950">
      <svg
        viewBox="0 0 400 180"
        className="h-full w-full"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="mtnGrad" x1="200" y1="52" x2="200" y2="180" gradientUnits="userSpaceOnUse">
            <stop stopColor="#10B981" stopOpacity="0.32" />
            <stop offset="1" stopColor="#04110E" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        {/* Topographic contours */}
        <path
          d="M-10 140 Q 90 100 180 120 T 410 95"
          stroke="#10B981"
          strokeOpacity="0.2"
          strokeWidth="1.2"
        />
        <path
          d="M-10 118 Q 100 72 200 96 T 410 68"
          stroke="#34D399"
          strokeOpacity="0.16"
          strokeWidth="1.2"
        />
        {/* Mountain silhouettes */}
        <path
          d="M0 180 L92 84 L166 138 L254 52 L346 128 L400 94 L400 180 Z"
          fill="url(#mtnGrad)"
        />
        <path
          d="M92 84 L166 138 L254 52 L346 128"
          stroke="#34D399"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
        {/* Trail route dashed path */}
        <path
          d="M58 152 C 110 140, 130 112, 166 116 C 204 120, 224 72, 254 52"
          stroke="#6EE7B7"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        {/* Trail waypoints */}
        <circle cx="58" cy="152" r="4" fill="#10B981" />
        <circle cx="166" cy="116" r="3.5" fill="#6EE7B7" />
        <circle cx="254" cy="52" r="6" fill="#10B981" fillOpacity="0.3" />
        <circle cx="254" cy="52" r="3" fill="#A7F3D0" />
      </svg>
    </div>
  );
}

function HotelVisual() {
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-[#231B12] via-[#151821] to-[#0B0F19]">
      <svg
        viewBox="0 0 400 180"
        className="h-full w-full"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="hotelFill" x1="200" y1="36" x2="200" y2="180" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F59E0B" stopOpacity="0.22" />
            <stop offset="1" stopColor="#0B0F19" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        {/* Subtle skyline horizon & ambient glow */}
        <line x1="24" y1="158" x2="376" y2="158" stroke="#FBBF24" strokeOpacity="0.22" strokeWidth="1.2" />
        {/* Side wings */}
        <path d="M84 158 V96 H138" stroke="#FBBF24" strokeOpacity="0.32" strokeWidth="1.4" />
        <rect x="84" y="96" width="54" height="62" fill="#F59E0B" fillOpacity="0.06" />
        <path d="M316 158 V96 H262" stroke="#FBBF24" strokeOpacity="0.32" strokeWidth="1.4" />
        <rect x="262" y="96" width="54" height="62" fill="#F59E0B" fillOpacity="0.06" />
        {/* Side wing windows */}
        <rect x="96" y="108" width="12" height="10" rx="1.5" fill="#FBBF24" fillOpacity="0.25" />
        <rect x="116" y="108" width="12" height="10" rx="1.5" fill="#FBBF24" fillOpacity="0.12" />
        <rect x="96" y="128" width="12" height="10" rx="1.5" fill="#FBBF24" fillOpacity="0.12" />
        <rect x="116" y="128" width="12" height="10" rx="1.5" fill="#FBBF24" fillOpacity="0.3" />
        <rect x="272" y="108" width="12" height="10" rx="1.5" fill="#FBBF24" fillOpacity="0.12" />
        <rect x="292" y="108" width="12" height="10" rx="1.5" fill="#FBBF24" fillOpacity="0.28" />
        <rect x="272" y="128" width="12" height="10" rx="1.5" fill="#FBBF24" fillOpacity="0.28" />
        <rect x="292" y="128" width="12" height="10" rx="1.5" fill="#FBBF24" fillOpacity="0.12" />
        {/* Main hotel tower */}
        <rect x="138" y="42" width="124" height="116" fill="url(#hotelFill)" stroke="#FCD34D" strokeOpacity="0.58" strokeWidth="1.5" />
        <line x1="130" y1="42" x2="270" y2="42" stroke="#FCD34D" strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />
        {/* Window grid */}
        <rect x="154" y="56" width="16" height="12" rx="1.5" fill="#FCD34D" fillOpacity="0.5" />
        <rect x="178" y="56" width="16" height="12" rx="1.5" fill="#FBBF24" fillOpacity="0.16" />
        <rect x="206" y="56" width="16" height="12" rx="1.5" fill="#FCD34D" fillOpacity="0.45" />
        <rect x="230" y="56" width="16" height="12" rx="1.5" fill="#FCD34D" fillOpacity="0.3" />
        <rect x="154" y="78" width="16" height="12" rx="1.5" fill="#FBBF24" fillOpacity="0.16" />
        <rect x="178" y="78" width="16" height="12" rx="1.5" fill="#FCD34D" fillOpacity="0.45" />
        <rect x="206" y="78" width="16" height="12" rx="1.5" fill="#FBBF24" fillOpacity="0.16" />
        <rect x="230" y="78" width="16" height="12" rx="1.5" fill="#FCD34D" fillOpacity="0.5" />
        <rect x="154" y="100" width="16" height="12" rx="1.5" fill="#FCD34D" fillOpacity="0.35" />
        <rect x="178" y="100" width="16" height="12" rx="1.5" fill="#FBBF24" fillOpacity="0.18" />
        <rect x="206" y="100" width="16" height="12" rx="1.5" fill="#FCD34D" fillOpacity="0.4" />
        <rect x="230" y="100" width="16" height="12" rx="1.5" fill="#FBBF24" fillOpacity="0.14" />
        {/* Arched entrance */}
        <path d="M180 158 V138 A20 20 0 0 1 220 138 V158" fill="#0B0F19" fillOpacity="0.55" stroke="#FCD34D" strokeOpacity="0.68" strokeWidth="1.5" />
        <line x1="200" y1="118" x2="200" y2="158" stroke="#FBBF24" strokeOpacity="0.35" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

function FplVisual() {
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-[#052E1E] via-[#071D26] to-[#082F49]">
      <svg
        viewBox="0 0 400 180"
        className="h-full w-full"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Subtle mow stripes */}
        <rect x="44" y="22" width="312" height="136" rx="4" fill="#10B981" fillOpacity="0.06" />
        <rect x="106" y="22" width="62" height="136" fill="#10B981" fillOpacity="0.05" />
        <rect x="232" y="22" width="62" height="136" fill="#10B981" fillOpacity="0.05" />
        {/* Pitch outline & markings */}
        <rect x="44" y="22" width="312" height="136" rx="4" stroke="#34D399" strokeOpacity="0.48" strokeWidth="1.5" />
        <line x1="200" y1="22" x2="200" y2="158" stroke="#34D399" strokeOpacity="0.38" strokeWidth="1.3" />
        <circle cx="200" cy="90" r="24" stroke="#34D399" strokeOpacity="0.42" strokeWidth="1.3" />
        <circle cx="200" cy="90" r="2.5" fill="#6EE7B7" fillOpacity="0.85" />
        {/* Penalty & goal boxes */}
        <rect x="44" y="52" width="46" height="76" stroke="#34D399" strokeOpacity="0.36" strokeWidth="1.3" />
        <rect x="44" y="70" width="18" height="40" stroke="#34D399" strokeOpacity="0.28" strokeWidth="1.2" />
        <rect x="310" y="52" width="46" height="76" stroke="#34D399" strokeOpacity="0.36" strokeWidth="1.3" />
        <rect x="338" y="70" width="18" height="40" stroke="#34D399" strokeOpacity="0.28" strokeWidth="1.2" />
        {/* Minimal dashed tactical path */}
        <path
          d="M118 118 C 154 114, 170 72, 212 68 C 248 64, 266 96, 294 92"
          stroke="#6EE7B7"
          strokeOpacity="0.68"
          strokeWidth="1.8"
          strokeDasharray="4 5"
          strokeLinecap="round"
        />
        {/* Minimal formation dots */}
        <circle cx="118" cy="118" r="4" fill="#10B981" stroke="#A7F3D0" strokeWidth="1.2" />
        <circle cx="142" cy="58" r="3.5" fill="#10B981" fillOpacity="0.6" />
        <circle cx="212" cy="68" r="4" fill="#22D3EE" fillOpacity="0.7" />
        <circle cx="256" cy="122" r="3.5" fill="#10B981" fillOpacity="0.6" />
        <circle cx="294" cy="92" r="6" fill="#34D399" fillOpacity="0.28" />
        <circle cx="294" cy="92" r="3" fill="#ECFDF5" />
      </svg>
    </div>
  );
}

function TransitVisual() {
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-[#2A0E12] via-[#1B1216] to-[#1A1412]">
      <svg
        viewBox="0 0 400 180"
        className="h-full w-full"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="busBodyFill" x1="120" y1="68" x2="270" y2="128" gradientUnits="userSpaceOnUse">
            <stop stopColor="#EF4444" stopOpacity="0.34" />
            <stop offset="1" stopColor="#7F1D1D" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {/* Background secondary route line */}
        <path
          d="M20 56 H120 Q144 56 164 78 L212 132 Q228 148 258 148 H380"
          stroke="#F59E0B"
          strokeOpacity="0.3"
          strokeWidth="1.8"
          strokeDasharray="6 5"
        />
        {/* Main horizontal road & transit line */}
        <line x1="20" y1="126" x2="380" y2="126" stroke="#EF4444" strokeOpacity="0.72" strokeWidth="2.4" strokeLinecap="round" />
        {/* Stop nodes along route */}
        <circle cx="62" cy="126" r="4.5" fill="#181012" stroke="#FCA5A5" strokeWidth="2" />
        <circle cx="318" cy="126" r="4.5" fill="#181012" stroke="#FCA5A5" strokeWidth="2" />
        <circle cx="356" cy="126" r="3.5" fill="#181012" stroke="#FCD34D" strokeWidth="1.8" />
        {/* Minimalist static bus silhouette */}
        <rect
          x="126"
          y="64"
          width="148"
          height="52"
          rx="8"
          fill="url(#busBodyFill)"
          stroke="#FCA5A5"
          strokeOpacity="0.72"
          strokeWidth="1.6"
        />
        {/* Clean subtle roof line */}
        <path d="M150 64 V59 H226 V64" stroke="#FCA5A5" strokeOpacity="0.45" strokeWidth="1.4" />
        {/* Minimal window panes */}
        <rect x="138" y="75" width="22" height="17" rx="2.5" stroke="#FEE2E2" strokeOpacity="0.5" strokeWidth="1.3" fill="#0F0B0D" fillOpacity="0.45" />
        <rect x="166" y="75" width="22" height="17" rx="2.5" stroke="#FEE2E2" strokeOpacity="0.5" strokeWidth="1.3" fill="#0F0B0D" fillOpacity="0.45" />
        <rect x="194" y="75" width="22" height="17" rx="2.5" stroke="#FEE2E2" strokeOpacity="0.5" strokeWidth="1.3" fill="#0F0B0D" fillOpacity="0.45" />
        <rect x="222" y="75" width="18" height="17" rx="2.5" stroke="#FEE2E2" strokeOpacity="0.5" strokeWidth="1.3" fill="#0F0B0D" fillOpacity="0.45" />
        <rect x="246" y="75" width="22" height="22" rx="2.5" stroke="#FEE2E2" strokeOpacity="0.6" strokeWidth="1.3" fill="#0F0B0D" fillOpacity="0.45" />
        {/* Stripe accent */}
        <line x1="126" y1="102" x2="274" y2="102" stroke="#FCA5A5" strokeOpacity="0.38" strokeWidth="1.5" />
        {/* Wheels */}
        <circle cx="158" cy="116" r="10" fill="#181012" stroke="#FCA5A5" strokeOpacity="0.82" strokeWidth="2" />
        <circle cx="158" cy="116" r="3.5" fill="#FEE2E2" fillOpacity="0.7" />
        <circle cx="242" cy="116" r="10" fill="#181012" stroke="#FCA5A5" strokeOpacity="0.82" strokeWidth="2" />
        <circle cx="242" cy="116" r="3.5" fill="#FEE2E2" fillOpacity="0.7" />
        {/* Subtle headlight beam */}
        <line x1="274" y1="108" x2="294" y2="108" stroke="#FCD34D" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
