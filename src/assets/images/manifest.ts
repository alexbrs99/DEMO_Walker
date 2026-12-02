export interface ImageVariant {
  src: string;
  width: number;
}

export interface OptimizedImage {
  width: number;
  height: number;
  avif: ImageVariant[];
  webp: ImageVariant[];
}

export const HERO_SIZES =
  '(min-width: 1024px) 480px, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)';

export const CARD_SIZES =
  '(min-width: 1024px) 380px, (min-width: 768px) 46vw, calc(100vw - 2.5rem)';

export const PHILOSOPHY_SIZES = '100vw';

export function srcSet(variants: readonly ImageVariant[]): string {
  return variants.map((variant) => `${variant.src} ${variant.width}w`).join(', ');
}

function portrait(name: string): OptimizedImage {
  const widths = [480, 720, 896];
  return {
    width: 896,
    height: 1200,
    avif: widths.map((width) => ({ src: `/images/${name}-${width}.avif`, width })),
    webp: widths.map((width) => ({ src: `/images/${name}-${width}.webp`, width })),
  };
}

function landscape(name: string, widths: number[], width: number, height: number): OptimizedImage {
  return {
    width,
    height,
    avif: widths.map((variantWidth) => ({
      src: `/images/${name}-${variantWidth}.avif`,
      width: variantWidth,
    })),
    webp: widths.map((variantWidth) => ({
      src: `/images/${name}-${variantWidth}.webp`,
      width: variantWidth,
    })),
  };
}

export const IMAGES = {
  jamesHero: portrait('james-hero'),
  jamesAbout: portrait('james-about'),
  programFoundation: portrait('program-foundation'),
  programBuild: portrait('program-build'),
  programPerform: portrait('program-perform'),
  philosophyGym: landscape('philosophy-gym', [720, 1100, 1376], 1376, 768),
} as const;
