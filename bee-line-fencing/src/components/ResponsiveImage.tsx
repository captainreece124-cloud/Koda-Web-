import type { ImgHTMLAttributes } from 'react'
import { unsplashSrc, unsplashSrcSet } from '../lib/images'

interface ResponsiveImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  id: string
  alt: string
  sizes?: string
  loading?: 'lazy' | 'eager'
}

export default function ResponsiveImage({
  id,
  alt,
  sizes = '100vw',
  loading = 'lazy',
  className,
  ...rest
}: ResponsiveImageProps) {
  return (
    <img
      src={unsplashSrc(id, 1200, 80)}
      srcSet={unsplashSrcSet(id)}
      sizes={sizes}
      alt={alt}
      loading={loading}
      className={className}
      {...rest}
    />
  )
}
