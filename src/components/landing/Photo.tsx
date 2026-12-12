import React from "react";
import type { PhotoSet } from "./photos";

interface PhotoProps {
  photo: PhotoSet;
  alt: string;
  /** Width the image occupies at each breakpoint, so the browser downloads the smallest sufficient file. */
  sizes: string;
  /** Above the fold: load at once and at high priority. Everything else is lazy. */
  priority?: boolean;
  className?: string;
}

/**
 * One photograph with responsive sources. Width and height come from the source, so the box is reserved before
 * the file arrives. Cropping is done in CSS (`object-fit: cover` plus a per image `object-position`), never by
 * stretching.
 */
export const Photo: React.FC<PhotoProps> = ({ photo, alt, sizes, priority = false, className }) => {
  const largest = photo.variants[photo.variants.length - 1];
  return (
    <img
      className={className}
      src={largest.url}
      srcSet={photo.variants.map((v) => `${v.url} ${v.width}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      width={photo.width}
      height={photo.height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
    />
  );
};
