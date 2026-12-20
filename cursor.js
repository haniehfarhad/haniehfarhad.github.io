// Light cursor trail: short strokes that follow the mouse and fade, like the grid on the homepage,
// plus a soft ring that grows over links and images. Mouse only: off on touch screens and for
// people who ask their system for reduced motion. It only draws while the mouse is moving.
(() => {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40';
  const ring = document.createElement('div');
  ring.setAttribute('aria-hidden', 'true');
  ring.style.cssText = 'position:fixed;left:0;top:0;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;' +
    'border:1.5px solid var(--cc,#4e7a45);pointer-events:none;z-index:41;opacity:0;' +
    'transition:width .25s,height .25s,margin .25s,opacity .25s,background-color .25s';
  if (document.body) document.body.append(cv, ring);
  else document.addEventListener('DOMContentLoaded', () => document.body.append(cv, ring));

  const fx = cv.getContext('2d');
  const LIFE = 520;               // ms a stroke stays visible
  let W = 0, H = 0, pts = [], mx = -100, my = -100, rx = -100, ry = -100, col = '#4e7a45', running = false;

  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; fx.setTransform(d, 0, 0, d, 0, 0);
  };
  size(); addEventListener('resize', size);

  const accent = el => {
    const c = el && el.closest && el.closest('[data-c]');
    return (c && c.dataset.c) || getComputedStyle(document.documentElement).getPropertyValue('--acc').trim() || '#4e7a45';
  };

  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const t = performance.now(), last = pts[pts.length - 1];
    mx = e.clientX; my = e.clientY;
    if (!last || Math.hypot(mx - last.x, my - last.y) > 9) {
      const a = last ? Math.atan2(my - last.y, mx - last.x) : 0;
      pts.push({ x: mx, y: my, a, t });
      if (pts.length > 40) pts.shift();
    }
    ring.style.opacity = '1';
    if (!running) { running = true; requestAnimationFrame(loop); }
  }, { passive: true });

  addEventListener('pointerover', e => {
    col = accent(e.target);
    ring.style.setProperty('--cc', col);
    const big = e.target.closest && e.target.closest('a,button,img.zoom,input,.card,[role=tab]');
    ring.style.width = ring.style.height = big ? '52px' : '30px';
    ring.style.margin = big ? '-26px 0 0 -26px' : '-15px 0 0 -15px';
    ring.style.backgroundColor = big ? 'color-mix(in srgb,' + col + ' 12%,transparent)' : 'transparent';
  }, { passive: true });
  document.addEventListener('pointerleave', () => { ring.style.opacity = '0'; });

  function loop(t) {
    fx.clearRect(0, 0, W, H);
    while (pts.length && t - pts[0].t > LIFE) pts.shift();
    fx.strokeStyle = col; fx.lineCap = 'round';
    for (const p of pts) {
      const k = 1 - (t - p.t) / LIFE, L = 4 + 7 * k;
      fx.globalAlpha = k * .7; fx.lineWidth = 1 + k;
      // strokes stand across the path, like the grid's little lines turning to follow you
      const a = p.a + Math.PI / 2;
      fx.beginPath(); fx.moveTo(p.x - Math.cos(a) * L, p.y - Math.sin(a) * L); fx.lineTo(p.x + Math.cos(a) * L, p.y + Math.sin(a) * L); fx.stroke();
    }
    fx.globalAlpha = 1;
    rx += (mx - rx) * .22; ry += (my - ry) * .22;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    if (pts.length || Math.hypot(mx - rx, my - ry) > .3) requestAnimationFrame(loop);
    else { running = false; fx.clearRect(0, 0, W, H); }
  }
})();
