import { useEffect, useState } from 'react';

export type ViewportTier = 'mobile' | 'tablet' | 'desktop';

export interface DeviceCapabilities {
  tier: ViewportTier;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isCoarsePointer: boolean;
  reducedMotion: boolean;
  canHover: boolean;
}

const getInitial = (): DeviceCapabilities => {
  if (typeof window === 'undefined') {
    return {
      tier: 'desktop',
      isMobile: false,
      isTablet: false,
      isDesktop: true,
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
    isMobile: tier === 'mobile',
    isTablet: tier === 'tablet',
    isDesktop: tier === 'desktop',
    isCoarsePointer,
    reducedMotion,
    canHover,
  };
};

/**
 * Tracks viewport tier, pointer precision, hover capability, and reduced-motion.
 * Cleans up all media query & resize listeners on unmount.
 */
export const useDeviceCapabilities = (): DeviceCapabilities => {
  const [caps, setCaps] = useState<DeviceCapabilities>(getInitial);

  useEffect(() => {
    const mqCoarse = window.matchMedia('(pointer: coarse)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqHover = window.matchMedia('(hover: hover) and (pointer: fine)');

    const update = () => {
      const w = window.innerWidth;
      const tier: ViewportTier = w < 600 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop';
      setCaps((prev) => {
        if (
          prev.tier === tier &&
          prev.isCoarsePointer === mqCoarse.matches &&
          prev.reducedMotion === mqReduced.matches &&
          prev.canHover === mqHover.matches
        ) {
          return prev;
        }
        return {
          tier,
          isMobile: tier === 'mobile',
          isTablet: tier === 'tablet',
          isDesktop: tier === 'desktop',
          isCoarsePointer: mqCoarse.matches,
          reducedMotion: mqReduced.matches,
          canHover: mqHover.matches,
        };
      });
    };

    update();
    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('orientationchange', update, { passive: true });
    mqCoarse.addEventListener('change', update);
    mqReduced.addEventListener('change', update);
    mqHover.addEventListener('change', update);

    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
      mqCoarse.removeEventListener('change', update);
      mqReduced.removeEventListener('change', update);
      mqHover.removeEventListener('change', update);
    };
  }, []);

  return caps;
};
