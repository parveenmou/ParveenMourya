import { useEffect, useRef, useState } from 'react'
import asset from '../utils/asset.js'

// "/assets/work/x-desktop.webp" + 640 -> "/assets/work/x-desktop-640.webp"
const variant = (src, w) => src.replace(/\.webp$/, `-${w}.webp`)

/**
 * Lazy-loaded responsive image with a shimmer placeholder and a fade-in.
 *
 *  - Native `loading="lazy"` (use `priority` for anything above the fold).
 *  - `variants` lists extra pre-generated widths (files named `<name>-<w>.webp`);
 *    `fullWidth` is the width of `src` itself. The browser picks the smallest that
 *    still looks sharp, so phones don't download desktop-sized screenshots.
 *  - width/height reserve the space, so nothing jumps when the image arrives.
 *
 * The parent must be `position: relative` (the shimmer fills it).
 */
export default function LazyImage({
  src,
  alt,
  width,
  height,
  variants = [],
  fullWidth,
  sizes,
  priority = false,
  className = '',
}) {
  const ref = useRef(null)
  const [loaded, setLoaded] = useState(false)

  // Already in the cache? onLoad may have fired before React attached it.
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true)
  }, [])

  const srcSet = variants.length
    ? [...variants.map((w) => `${asset(variant(src, w))} ${w}w`), `${asset(src)} ${fullWidth}w`].join(', ')
    : undefined

  return (
    <>
      <span
        aria-hidden="true"
        className={`img-shimmer pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          loaded ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <img
        ref={ref}
        src={asset(src)}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`lazy-img ${loaded ? 'is-loaded' : ''} ${className}`}
      />
    </>
  )
}
