import Image from 'next/image';
import { asset } from '@/lib/asset';

/** Оригинальный знак компании: путь учитывает подпапку GitHub Pages. */
export function LogoMark({ size = 38, title }: { size?: number; color?: string; title?: string }) {
  return (
    <Image
      className="logo__mark"
      src={asset('/logo-roseco.png')}
      width={size}
      height={size}
      alt={title ?? ''}
    />
  );
}
