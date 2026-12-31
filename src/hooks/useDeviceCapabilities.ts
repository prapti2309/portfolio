import { useEffect, useState } from 'react';

export type ViewportTier = 'mobile' | 'tablet' | 'desktop';

export interface DeviceCapabilities {
  tier: ViewportTier;
  isSmallMobile: boolean;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isUltrawide: boolean;
  isCoarsePointer: boolean;
  reducedMotion: boolean;
  canHover: boolean;
}

const getCapabilities = (): DeviceCapabilities => {
  if (typeof window === 'undefined') {
    return {
      tier: 'desktop',
      isSmallMobile: false,
      isMobile: false,
      isTablet: false,
      isDesktop: true,
      isUltrawide: false,
      isCoarsePointer: false,
      reducedMotion: false,
      canHover: true,
    };
  }
  const w = window.innerWidth;
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const tier: ViewportTier = w < 600 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop';
  return {
    tier,
    isSmallMobile: w < 375,
    isMobile: tier === 'mobile',
    isTablet: tier === 'tablet',
    isDesktop: tier === 'desktop',
    isUltrawide: w >= 1920,
    isCoarsePointer,
    reducedMotion,
    canHover,
  };
};

/**
 * Tracks viewport tier (320px -> 2560px+), pointer precision, hover capability,
 * and reduced-motion preference. Cleans up all listeners cleanly on unmount.
 */
export const useDeviceCapabilities = (): DeviceCapabilities => {
  const [caps, setCaps] = useState<DeviceCapabilities>(getCapabilities);

  useEffect(() => {
    const mqCoarse = window.matchMedia('(pointer: coarse)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqHover = window.matchMedia('(hover: hover) and (pointer: fine)');

    let resizeTimer = 0;

    const update = () => {
      const next = getCapabilities();
      setCaps((prev) => {
        if (
          prev.tier === next.tier &&
          prev.isSmallMobile === next.isSmallMobile &&
          prev.isUltrawide === next.isUltrawide &&
          prev.isCoarsePointer === next.isCoarsePointer &&
          prev.reducedMotion === next.reducedMotion &&
          prev.canHover === next.canHover
        ) {
          return prev;
        }
        return next;
      });
    };

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(update, 80);
    };

    update();
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', update, { passive: true });
    mqCoarse.addEventListener('change', update);
    mqReduced.addEventListener('change', update);
    mqHover.addEventListener('change', update);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', update);
      mqCoarse.removeEventListener('change', update);
      mqReduced.removeEventListener('change', update);
      mqHover.removeEventListener('change', update);
    };
  }, []);

  return caps;
};
