import type { ImgHTMLAttributes } from 'react';
import { images, type ImageName } from '../lib/images';

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'width' | 'height'> & {
  name: ImageName;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Mostra um placeholder desfocado (LQIP) enquanto a imagem carrega */
  placeholder?: boolean;
};

/** Imagem responsiva otimizada (WebP + srcset + LQIP, sem JavaScript extra). */
export function SmartImage({ name, alt, sizes, priority, placeholder = true, style, ...rest }: Props) {
  const img = images[name];
  return (
    <img
      src={img.src}
      srcSet={img.srcset}
      sizes={sizes}
      width={img.w}
      height={img.h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      style={
        placeholder
          ? { backgroundImage: `url(${img.lqip})`, backgroundSize: 'cover', backgroundPosition: 'center', ...style }
          : style
      }
      {...rest}
    />
  );
}
