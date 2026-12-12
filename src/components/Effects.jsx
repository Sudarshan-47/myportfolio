import { useEffect, useRef } from 'react';

// Mouse-only effects: cursor ring, spotlight, magnetic buttons, card light, hero parallax.
// Does nothing on touch devices or when reduced motion is requested. The system cursor stays visible.
export default function Effects() {
  const ringRef = useRef(null);

  useEffect(() => {
    const queries = [matchMedia('(hover: hover) and (pointer: fine)'), matchMedia('(prefers-reduced-motion: reduce)')];
    let stop = () => {};

    const start = () => {
      stop();
      stop = () => {};
      if (!queries[0].matches || queries[1].matches) return;

      const ring = ringRef.current;
      const spot = document.querySelector('.spot');
      const hero = document.querySelector('.hero');
      const target = { x: 0, y: 0 };
      const pos = { x: 0, y: 0 };
      let frame = 0;
      let magnet = null;
      let shown = false;

      const follow = () => {
        pos.x += (target.x - pos.x) * 0.22;
        pos.y += (target.y - pos.y) * 0.22;
        ring.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
        frame = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.3 ? requestAnimationFrame(follow) : 0;
      };
      const release = () => {
        magnet?.style.removeProperty('--mx');
        magnet?.style.removeProperty('--my');
        magnet = null;
      };
      const hide = () => {
        shown = false;
        ring.classList.remove('on');
        spot.classList.remove('on');
        release();
      };

      const move = (e) => {
        if (e.pointerType !== 'mouse') return;
        const { clientX: x, clientY: y } = e;
        const el = e.target;
        target.x = x;
        target.y = y;
        if (!shown) { pos.x = x; pos.y = y; shown = true; }
        if (!frame) frame = requestAnimationFrame(follow);

        ring.classList.toggle('on', !el.closest('input, textarea, dialog'));
        ring.classList.toggle('over', !!el.closest('a, button'));
        spot.classList.add('on');
        spot.style.transform = `translate3d(${x}px, ${y}px, 0)`;

        const card = el.closest('.card');
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--x', `${x - r.left}px`);
          card.style.setProperty('--y', `${y - r.top}px`);
        }

        const btn = el.closest('.actions .btn, .btn.primary');
        if (btn !== magnet) release();
        if (btn) {
          magnet = btn;
          const r = btn.getBoundingClientRect();
          btn.style.setProperty('--mx', `${(x - r.left - r.width / 2) * 0.16}px`);
          btn.style.setProperty('--my', `${(y - r.top - r.height / 2) * 0.22}px`);
        }

        if (window.scrollY < window.innerHeight) {
          hero.style.setProperty('--px', ((x / window.innerWidth) * 2 - 1).toFixed(3));
          hero.style.setProperty('--py', ((y / window.innerHeight) * 2 - 1).toFixed(3));
        }
      };

      window.addEventListener('pointermove', move, { passive: true });
      document.documentElement.addEventListener('pointerleave', hide);
      stop = () => {
        cancelAnimationFrame(frame);
        hide();
        window.removeEventListener('pointermove', move);
        document.documentElement.removeEventListener('pointerleave', hide);
      };
    };

    start();
    queries.forEach((q) => q.addEventListener('change', start));
    return () => { stop(); queries.forEach((q) => q.removeEventListener('change', start)); };
  }, []);

  return <div ref={ringRef} className="cursor" aria-hidden="true"><i /></div>;
}
