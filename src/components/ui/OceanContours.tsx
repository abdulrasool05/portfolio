import { cn } from '@/lib/utils';

interface OceanContoursProps {
  variant?: 'hero' | 'subtle';
  className?: string;
}

/**
 * Non-techy physical studio lighting in the Midnight Ocean Cobalt & Ice-Blue
 * palette: off-canvas moonlit ocean pools + soft volumetric diagonal light
 * curtains (zero wireframe/contour lines, zero circles, zero purple).
 */
export function OceanContours({
  variant = 'hero',
  className,
}: OceanContoursProps) {
  if (variant === 'subtle') {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 overflow-hidden select-none',
          className
        )}
      >
        <div
          className="absolute -top-32 left-[12%] h-[32rem] w-[54rem] rounded-full opacity-70 blur-[120px] dark:opacity-100"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(37, 99, 235, 0.14) 0%, rgba(56, 189, 248, 0.06) 48%, transparent 75%)',
          }}
        />
        <div
          className="absolute right-[-10%] bottom-[-12rem] h-[28rem] w-[44rem] rounded-full opacity-60 blur-[120px] dark:opacity-90"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(14, 165, 233, 0.11) 0%, transparent 72%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden select-none',
        className
      )}
    >
      {/* 1. Off-canvas overhead moonlit ocean pool (top-left) */}
      <div
        className="absolute -top-44 -left-24 h-[42rem] w-[62rem] rounded-full opacity-75 blur-[130px] dark:opacity-100"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(37, 99, 235, 0.24) 0%, rgba(14, 165, 233, 0.11) 45%, transparent 74%)',
        }}
      />

      {/* 2. Breathing sapphire-ice counter-pool behind portrait (top-right) */}
      <div
        className="animate-aurora-breathe absolute top-[-6rem] right-[-8rem] h-[40rem] w-[46rem] rounded-full opacity-70 blur-[135px] dark:opacity-100"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.22) 0%, rgba(29, 78, 216, 0.14) 48%, transparent 74%)',
        }}
      />

      {/* 3. Volumetric overhead studio light beam (softly masked, zero hard edges) */}
      <div
        className="absolute -top-36 left-1/2 h-[88vh] w-[115vw] -translate-x-1/2 -rotate-[9deg] opacity-55 blur-[56px] dark:opacity-95"
        style={{
          background:
            'conic-gradient(from 180deg at 52% 0%, transparent 36%, rgba(56, 189, 248, 0.09) 46%, rgba(186, 230, 253, 0.17) 50%, rgba(37, 99, 235, 0.10) 54%, transparent 64%)',
          maskImage:
            'radial-gradient(ellipse 75% 78% at 50% 0%, #000 18%, transparent 74%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 78% at 50% 0%, #000 18%, transparent 74%)',
        }}
      />

      {/* 4. Soft diffused diagonal silk aurora wash (pure light, zero wireframe lines) */}
      <div
        className="absolute inset-x-[-10%] top-[18%] h-[26rem] -rotate-[14deg] opacity-55 blur-[72px] dark:opacity-85"
        style={{
          background:
            'linear-gradient(90deg, transparent 8%, rgba(29, 78, 216, 0.14) 30%, rgba(56, 189, 248, 0.20) 56%, rgba(125, 211, 252, 0.12) 74%, transparent 92%)',
        }}
      />
    </div>
  );
}
