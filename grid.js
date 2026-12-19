// Generative line field: short strokes on a grid that drift slowly and turn towards the pointer.
// Usage: makeField(canvasElement, {colors:['#4e7a45'], gap:26})
function makeField(cv, o) {
  const fx = cv.getContext('2d');
  const colors = o.colors || ['#151515'];
  const gap = o.gap || 26;
  let W = 0, H = 0, mx = -1e4, my = -1e4, ci = 0, t0 = 0, run = true;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const size = () => {
    const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1;
    W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; fx.setTransform(d, 0, 0, d, 0, 0);
  };
  const draw = t => {
    t0 = t; fx.clearRect(0, 0, W, H);
    const ink = getComputedStyle(cv).color;
    for (let x = gap / 2; x < W; x += gap) for (let y = gap / 2; y < H; y += gap) {
      const dx = mx - x, dy = my - y, d = Math.hypot(dx, dy), near = Math.max(0, 1 - d / 200);
      const a = near > 0 ? Math.atan2(dy, dx) : Math.sin(x * .02 + t * .0004) + Math.cos(y * .025 + t * .0003);
      const L = 6 + near * 9;
      fx.strokeStyle = near > 0 ? colors[ci] : ink;
      fx.globalAlpha = near > 0 ? .35 + near * .65 : .2;
      fx.lineWidth = near > 0 ? 2 : 1;
      fx.beginPath(); fx.moveTo(x - Math.cos(a) * L, y - Math.sin(a) * L); fx.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); fx.stroke();
    }
    fx.globalAlpha = 1;
  };
  const roField = new ResizeObserver(() => { size(); draw(t0); });
  roField.observe(cv);
  const host = cv.parentElement;
  const mv = e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
  host.addEventListener('pointermove', mv);
  host.addEventListener('pointerdown', e => { mv(e); if (colors.length > 1) ci = (ci + 1) % colors.length; });
  host.addEventListener('pointerleave', () => { mx = my = -1e4; });
  const ioField = new IntersectionObserver(es => { run = es[0].isIntersecting; });
  ioField.observe(cv);
  const loop = t => { if (run) draw(t); requestAnimationFrame(loop); };
  if (reduce) { size(); draw(0); } else requestAnimationFrame(loop);
  return { setColor: c => { const i = colors.indexOf(c); if (i >= 0) ci = i; } };
}
