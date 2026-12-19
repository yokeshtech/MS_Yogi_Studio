import { useEffect, useState } from 'react';

export function useDeviceCapabilities() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: fine)');

    const sync = () => {
      setPrefersReducedMotion(motionQuery.matches);
      setHasFinePointer(pointerQuery.matches && window.innerWidth >= 1024);
    };

    sync();
    motionQuery.addEventListener('change', sync);
    pointerQuery.addEventListener('change', sync);
    window.addEventListener('resize', sync);

    return () => {
      motionQuery.removeEventListener('change', sync);
      pointerQuery.removeEventListener('change', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  return {
    prefersReducedMotion,
    hasFinePointer,
    enable3DInteractive: hasFinePointer && !prefersReducedMotion,
  };
}
