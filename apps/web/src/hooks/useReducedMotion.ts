import { useMemo } from 'react';
import { useMediaQuery } from './useMediaQuery';

export function useReducedMotion() {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  return useMemo(() => prefersReducedMotion, [prefersReducedMotion]);
}