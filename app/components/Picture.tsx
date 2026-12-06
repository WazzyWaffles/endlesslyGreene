import type { CSSProperties, ImgHTMLAttributes } from "react";

type SourceSet = {
  /** Intrinsic pixel width used in the descriptor (e.g. 1800). */
  width: number;
  avif: string;
  webp: string;
  fallback: string;
};

type PictureProps = {
  alt: string;
  sources: SourceSet[];
  sizes: string;
  className?: string;
  style?: CSSProperties;
  /** Intrinsic dimensions of the largest source — reserves layout. */
  width: number;
  height: number;
  /** Hero / LCP: eager + high fetch priority. */
  priority?: boolean;
  decoding?: ImgHTMLAttributes<HTMLImageElement>["decoding"];
};

/**
 * Responsive AVIF → WebP → fallback picture.
 * Keeps one network choice per browser; no double-download of formats.
 */
export function Picture({
  alt,
  sources,
  sizes,
  className,
  style,
  width,
  height,
  priority = false,
  decoding = "async",
}: PictureProps) {
  const ordered = [...sources].sort((a, b) => a.width - b.width);
  const largest = ordered[ordered.length - 1];

  const avifSrcSet = ordered.map((s) => `${s.avif} ${s.width}w`).join(", ");
  const webpSrcSet = ordered.map((s) => `${s.webp} ${s.width}w`).join(", ");
  const fallbackSrcSet = ordered
    .map((s) => `${s.fallback} ${s.width}w`)
    .join(", ");

  return (
    <picture>
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        className={className}
        style={style}
        src={largest.fallback}
        srcSet={fallbackSrcSet}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "low"}
        decoding={decoding}
        draggable={false}
      />
    </picture>
  );
}
