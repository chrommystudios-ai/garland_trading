import bgWavesLuminous from '../assets/bg-waves-luminous.webp';
import bgWavesRibbons from '../assets/bg-waves-ribbons.webp';
import bgWavesGradient from '../assets/bg-waves-gradient.webp';

export type BackgroundVariant = 'luminous' | 'ribbons' | 'gradient';

const BACKGROUNDS: Record<BackgroundVariant, string> = {
  luminous: bgWavesLuminous,
  ribbons: bgWavesRibbons,
  gradient: bgWavesGradient,
};

interface PageBackgroundProps {
  variant: BackgroundVariant;
  mode?: 'section' | 'fixed';
  surface?: 'primary' | 'soft';
  opacityClassName?: string;
}

export default function PageBackground({
  variant,
  mode = 'section',
  surface = 'primary',
  opacityClassName = 'opacity-75',
}: PageBackgroundProps) {
  const src = BACKGROUNDS[variant];
  const baseBgClass = surface === 'soft' ? 'bg-bg-soft' : 'bg-bg-primary';
  const sectionEdgeFadeClass =
    surface === 'soft'
      ? 'bg-[linear-gradient(180deg,var(--bg-soft)_0%,transparent_18%,transparent_82%,var(--bg-soft)_100%)]'
      : 'bg-[linear-gradient(180deg,var(--bg-primary)_0%,transparent_18%,transparent_82%,var(--bg-primary)_100%)]';

  if (mode === 'fixed') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${baseBgClass}`}
      >
        <img
          src={src}
          alt=""
          decoding="async"
          className={`h-full w-full object-cover object-center mix-blend-lighten select-none ${opacityClassName}`}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,19,46,0.52)_0%,rgba(6,19,46,0.16)_32%,rgba(6,19,46,0.28)_100%)]" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${baseBgClass}`}
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover object-center mix-blend-lighten select-none ${opacityClassName}`}
      />
      <div className={`absolute inset-0 ${sectionEdgeFadeClass}`} />
    </div>
  );
}
