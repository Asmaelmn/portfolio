import { useEffect } from 'react';

const SURFACE_SELECTOR = '[data-cursor-surface]';
const MAGNETIC_SELECTOR = '[data-magnetic]';

export function useCursorEffects() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    let activeSurface: HTMLElement | null = null;
    let activeMagnetic: HTMLElement | null = null;
    let pointerX = 0;
    let pointerY = 0;
    let animationFrame = 0;

    const clearSurface = () => {
      activeSurface?.classList.remove('is-pointer-active');
      activeSurface = null;
    };

    const clearMagnetic = () => {
      if (!activeMagnetic) return;
      activeMagnetic.classList.remove('is-magnetic-active');
      activeMagnetic.style.removeProperty('--magnetic-x');
      activeMagnetic.style.removeProperty('--magnetic-y');
      activeMagnetic = null;
    };

    const renderPointerEffects = () => {
      animationFrame = 0;

      if (activeSurface) {
        const bounds = activeSurface.getBoundingClientRect();
        activeSurface.style.setProperty('--pointer-x', `${pointerX - bounds.left}px`);
        activeSurface.style.setProperty('--pointer-y', `${pointerY - bounds.top}px`);
      }

      if (activeMagnetic) {
        const bounds = activeMagnetic.getBoundingClientRect();
        const strength = Number(activeMagnetic.dataset.magneticStrength ?? 5);
        const offsetX = ((pointerX - bounds.left) / bounds.width - 0.5) * strength * 2;
        const offsetY = ((pointerY - bounds.top) / bounds.height - 0.5) * strength * 2;

        activeMagnetic.style.setProperty('--magnetic-x', `${offsetX.toFixed(2)}px`);
        activeMagnetic.style.setProperty('--magnetic-y', `${offsetY.toFixed(2)}px`);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        clearEffects();
        return;
      }

      const target = event.target instanceof Element ? event.target : null;
      const nextSurface = target?.closest<HTMLElement>(SURFACE_SELECTOR) ?? null;
      const nextMagnetic = target?.closest<HTMLElement>(MAGNETIC_SELECTOR) ?? null;

      if (nextSurface !== activeSurface) {
        clearSurface();
        activeSurface = nextSurface;
        activeSurface?.classList.add('is-pointer-active');
      }

      if (nextMagnetic !== activeMagnetic) {
        clearMagnetic();
        activeMagnetic = nextMagnetic;
        activeMagnetic?.classList.add('is-magnetic-active');
      }

      pointerX = event.clientX;
      pointerY = event.clientY;

      if (!animationFrame) animationFrame = window.requestAnimationFrame(renderPointerEffects);
    };

    const clearEffects = () => {
      clearSurface();
      clearMagnetic();
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', clearEffects);
    window.addEventListener('blur', clearEffects);

    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', clearEffects);
      window.removeEventListener('blur', clearEffects);
      window.cancelAnimationFrame(animationFrame);
      clearEffects();
    };
  }, []);
}
