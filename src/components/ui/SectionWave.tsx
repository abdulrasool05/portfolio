import { cn } from '@/lib/utils';

type WaveVariant = 'soft' | 'layered' | 'arch';

interface SectionWaveProps {
  variant?: WaveVariant;
  flip?: boolean;
  fillClassName?: string;
  secondaryFillClassName?: string;
  className?: string;
}

export function SectionWave({
  variant = 'soft',
  flip = false,
  fillClassName = 'fill-[#E8F1FC] dark:fill-[#081224]',
  secondaryFillClassName = 'fill-blue-500/12 dark:fill-sky-400/12',
  className,
}: SectionWaveProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none relative -mb-px w-full overflow-hidden leading-none select-none',
        flip && '-mt-px mb-0 rotate-180',
        className
      )}
    >
      {variant === 'layered' && (
        <svg
          viewBox="0 0 1440 112"
          preserveAspectRatio="none"
          className="block h-12 w-full sm:h-16 lg:h-20"
        >
          <path
            d="M0,44 C260,104 520,0 820,48 C1080,90 1280,22 1440,54 L1440,112 L0,112 Z"
            className={secondaryFillClassName}
          />
          <path
            d="M0,68 C300,16 560,108 880,60 C1140,20 1310,78 1440,64 L1440,112 L0,112 Z"
            className={fillClassName}
          />
        </svg>
      )}

      {variant === 'soft' && (
        <svg
          viewBox="0 0 1440 92"
          preserveAspectRatio="none"
          className="block h-11 w-full sm:h-14 lg:h-18"
        >
          <path
            d="M0,34 C320,92 640,2 960,54 C1180,90 1340,42 1440,30 L1440,92 L0,92 Z"
            className={fillClassName}
          />
        </svg>
      )}

      {variant === 'arch' && (
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14 lg:h-16"
        >
          <path
            d="M0,80 C360,4 1080,4 1440,80 L1440,80 L0,80 Z"
            className={fillClassName}
          />
        </svg>
      )}
    </div>
  );
}
