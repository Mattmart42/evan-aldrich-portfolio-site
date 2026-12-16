import { createContext, useContext } from 'react';
import type Lenis from 'lenis';

export type MotionContextValue = {
  lenis: Lenis | null;
  smoothScrollActive: boolean;
};

export const MotionContext = createContext<MotionContextValue>({
  lenis: null,
  smoothScrollActive: false,
});

export function useMotion(): MotionContextValue {
  return useContext(MotionContext);
}

export function useLenis(): Lenis | null {
  return useContext(MotionContext).lenis;
}
