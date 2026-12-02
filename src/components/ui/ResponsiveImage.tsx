import { srcSet, type OptimizedImage } from '../../assets/images/manifest';

interface ResponsiveImageProps {
  image: OptimizedImage;
  alt: string;
  sizes: string;
  width: number;
  height: number;
  className?: string;
  pictureClassName?: string;
  priority?: boolean;
  loading?: 'eager' | 'lazy';
}

export function ResponsiveImage({
  image,
  alt,
  sizes,
  width,
  height,
  className,
  pictureClassName = 'block h-full w-full',
  priority = false,
  loading,
}: ResponsiveImageProps) {
  const fallback = image.webp[image.webp.length - 1]?.src ?? image.avif[image.avif.length - 1]?.src;

  return (
    <picture className={pictureClassName}>
      <source type="image/avif" srcSet={srcSet(image.avif)} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(image.webp)} sizes={sizes} />
      <img
        src={fallback}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading={loading ?? (priority ? 'eager' : 'lazy')}
        decoding={priority ? 'auto' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </picture>
  );
}
