import { useState } from 'react'

const FALLBACK = 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=86'

export default function OptimizedImage({
  src,
  alt,
  className = '',
  width,
  height,
  eager = false,
  sizes,
  srcSet,
}) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)

  return (
    <span
      className={`optimized-image ${loaded ? 'is-loaded' : 'is-loading'} ${className}`}
      style={width && height ? { aspectRatio: `${width} / ${height}` } : undefined}
    >
      <img
        src={failed ? FALLBACK : src}
        srcSet={failed ? undefined : srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (!failed) setFailed(true)
          setLoaded(true)
        }}
      />
    </span>
  )
}
