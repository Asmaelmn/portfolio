import { useEffect, useRef } from 'react';

/*
 * A quiet grid of data points behind the hero. Points near the cursor are pushed
 * outward and brighten, like samples reacting to a probe; with no cursor the field
 * breathes slowly. Colour is read from the theme's accent token, so it follows the
 * light/dark switch.
 */
function DotField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    const host = canvas?.parentElement;
    if (!canvas || !context || !host) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const spacing = 28;
    const radius = 150;
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    const pointer = { x: -9999, y: -9999, active: false };
    const eased = { x: -9999, y: -9999, strength: 0 };
    let color = '214, 190, 216';

    const readColor = () => {
      const probe = document.createElement('span');
      probe.style.color = getComputedStyle(document.documentElement).getPropertyValue('--color-accent');
      document.body.appendChild(probe);
      const match = getComputedStyle(probe).color.match(/\d+/g);
      probe.remove();
      if (match) color = match.slice(0, 3).join(', ');
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = host.clientWidth;
      height = host.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (time: number) => {
      frame = 0;
      context.clearRect(0, 0, width, height);

      eased.strength += ((pointer.active ? 1 : 0) - eased.strength) * 0.08;
      if (pointer.active) {
        eased.x += (pointer.x - eased.x) * 0.16;
        eased.y += (pointer.y - eased.y) * 0.16;
      }

      const t = time / 1000;
      const offsetX = (width % spacing) / 2;
      const offsetY = (height % spacing) / 2;

      for (let x = offsetX; x <= width; x += spacing) {
        for (let y = offsetY; y <= height; y += spacing) {
          // Fade the field towards the centre so it never competes with the text.
          const nx = (x / width) * 2 - 1;
          const ny = (y / height) * 2 - 1;
          const edge = Math.min(1, Math.max(0, Math.hypot(nx * 0.9, ny * 1.1) - 0.35));
          const breathe = reduced ? 0 : Math.sin(t * 0.8 + x * 0.012 + y * 0.018) * 0.5 + 0.5;

          let px = x;
          let py = y;
          let glow = 0;

          const dx = x - eased.x;
          const dy = y - eased.y;
          const distance = Math.hypot(dx, dy);
          if (eased.strength > 0.01 && distance < radius) {
            const force = (1 - distance / radius) ** 2 * eased.strength;
            px += (dx / (distance || 1)) * force * 14;
            py += (dy / (distance || 1)) * force * 14;
            glow = force;
          }

          const alpha = 0.09 + edge * 0.2 + breathe * edge * 0.08 + glow * 0.6;
          const size = 1 + glow * 1.6;
          context.fillStyle = `rgba(${color}, ${Math.min(alpha, 0.8)})`;
          context.beginPath();
          context.arc(px, py, size, 0, Math.PI * 2);
          context.fill();
        }
      }

      if (visible && !reduced) frame = requestAnimationFrame(draw);
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const bounds = host.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      if (!pointer.active) {
        eased.x = pointer.x;
        eased.y = pointer.y;
      }
      pointer.active = true;
      if (reduced) start();
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    const themeObserver = new MutationObserver(() => {
      readColor();
      start();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const resizeObserver = new ResizeObserver(() => {
      resize();
      start();
    });
    resizeObserver.observe(host);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    visibilityObserver.observe(host);

    readColor();
    resize();
    start();
    host.addEventListener('pointermove', onPointerMove);
    host.addEventListener('pointerleave', onPointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="dot-field" aria-hidden="true" />;
}

export default DotField;
