type ShotProps = {
  name: string;
  width: number;
  height: number;
  alt: string;
  layout?: keyof typeof slots;
  priority?: boolean;
};

// Mirror the grid tracks, gaps and figure padding for eager loads and
// browsers without automatic sizing of lazy images.
const slots = {
  hero: "(max-width: 680px) calc(100vw - 32px), (min-width: 900px) calc((min(1120px, 100vw - 48px) - clamp(32px, 5vw, 72px)) * 0.475), calc(100vw - 48px)",
  artifact: "(max-width: 680px) calc(100vw - 34px - 2 * clamp(16px, 3vw, 32px)), calc((min(1120px, 100vw - 48px) - clamp(24px, 6vw, 90px)) / 2 - 2px - 2 * clamp(16px, 3vw, 32px))",
  boldHero: "(max-width: 680px) calc(100vw - 32px), min(1180px, 100vw - 48px)",
  boldFigure: "(max-width: 680px) calc(100vw - 32px), (max-width: 900px) calc(100vw - 48px), calc((min(1180px, 100vw - 48px) - 128px) * 1.15 / 2.15)",
  boldLoad: "(max-width: 680px) calc(100vw - 34px - 2 * clamp(16px, 3vw, 32px)), (max-width: 900px) calc(100vw - 50px - 2 * clamp(16px, 3vw, 32px)), calc((min(1180px, 100vw - 48px) - 128px) * 1.15 / 2.15 - 2px - 2 * clamp(16px, 3vw, 32px))",
};

/**
 * A screenshot from /public/artifacts served as AVIF, then WebP, at two widths.
 * The PNG stays on disk because each figure links to it for the full-size view.
 */
export default function Shot({ name, width, height, alt, layout = "artifact", priority = false }: ShotProps) {
  const base = `/artifacts/${name}`;
  const sizes = priority ? slots[layout] : `auto, ${slots[layout]}`;
  return (
    <picture>
      <source type="image/avif" srcSet={`${base}-560.avif 560w, ${base}-1100.avif 1100w`} sizes={sizes} />
      <source type="image/webp" srcSet={`${base}-560.webp 560w, ${base}-1100.webp 1100w`} sizes={sizes} />
      <img
        src={`${base}-1100.webp`}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
      />
    </picture>
  );
}
