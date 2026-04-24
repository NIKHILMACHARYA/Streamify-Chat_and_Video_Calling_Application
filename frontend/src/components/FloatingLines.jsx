import { useEffect, useRef } from 'react';

/**
 * FloatingLines � pure Canvas 2D animated wave-lines background.
 * Props mirror the reactbits.dev FloatingLines API.
 */
export default function FloatingLines({
  linesGradient = ['#a78bfa', '#f472b6', '#22d3ee'],
  lineCount = 30,
  lineDistance = 29.5,
  bendRadius = 5.5,
  bendStrength = -0.5,
  animationSpeed = 0.8,
  interactive = true,
  parallax = true,
  parallaxStrength = 0.15,
  mixBlendMode = 'screen',
}) {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animId;
    let time = 0;

    /* -- resize -------------------------------- */
    const resize = () => {
      canvas.width  = canvas.offsetWidth  * (window.devicePixelRatio || 1);
      canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
    };
    resize();
    const ro = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(resize)
      : null;
    if (ro) ro.observe(canvas);

    /* -- mouse --------------------------------- */
    const onMove = (e) => {
      mouse.current.x = e.clientX / window.innerWidth;
      mouse.current.y = e.clientY / window.innerHeight;
    };
    if (interactive || parallax) window.addEventListener('pointermove', onMove);

    /* -- colour lerp --------------------------- */
    const lerpColor = (t) => {
      const stops = linesGradient;
      if (stops.length === 1) return stops[0];
      const scaled = t * (stops.length - 1);
      const idx    = Math.min(Math.floor(scaled), stops.length - 2);
      const f      = scaled - idx;
      const parseHex = (hex) => {
        const c = hex.replace('#', '');
        return [parseInt(c.slice(0,2),16), parseInt(c.slice(2,4),16), parseInt(c.slice(4,6),16)];
      };
      const [r1,g1,b1] = parseHex(stops[idx]);
      const [r2,g2,b2] = parseHex(stops[idx+1]);
      return `rgb(${Math.round(r1+(r2-r1)*f)},${Math.round(g1+(g2-g1)*f)},${Math.round(b1+(b2-b1)*f)})`;
    };

    /* -- draw ---------------------------------- */
    const draw = () => {
      const W = canvas.width  / (window.devicePixelRatio || 1);
      const H = canvas.height / (window.devicePixelRatio || 1);

      ctx.save();
      ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, W, H);

      const mx    = mouse.current.x;
      const my    = mouse.current.y;
      const pxOff = parallax ? (mx - 0.5) * parallaxStrength * W * 0.1 : 0;
      const pyOff = parallax ? (my - 0.5) * parallaxStrength * H * 0.1 : 0;

      const total = Array.isArray(lineCount) ? lineCount.reduce((a,b)=>a+b,0) : lineCount;

      for (let i = 0; i < total; i++) {
        const t      = total > 1 ? i / (total - 1) : 0;
        const color  = lerpColor(t);
        const baseY  = (i / (total + 1)) * H;
        const pts    = 200;

        ctx.beginPath();
        for (let p = 0; p <= pts; p++) {
          const px    = (p / pts) * W;
          const normX = px / W;
          const distX = normX - mx;
          const distY = (baseY / H) - my;
          const dist2 = distX*distX + distY*distY;
          const bend  = Math.exp(-dist2 * bendRadius * 10) * bendStrength * (my - baseY/H) * H * 0.6;
          const amp1  = H * 0.04 + i * (H * 0.002);
          const wave1 = Math.sin(normX*(2.5+i*0.18) + time*animationSpeed*0.7 + i*0.4) * amp1;
          const wave2 = Math.sin(normX*(1.3+i*0.07) - time*animationSpeed*0.5 + i*0.9) * H * 0.02;
          const drawX = px + pxOff;
          const drawY = baseY + wave1 + wave2 + bend + pyOff;
          if (p === 0) ctx.moveTo(drawX, drawY);
          else         ctx.lineTo(drawX, drawY);
        }

        ctx.globalAlpha = 0.25 + 0.55 * Math.sin(t * Math.PI);
        ctx.strokeStyle  = color;
        ctx.lineWidth    = 1.2 + Math.sin(t * Math.PI) * 0.8;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      ctx.restore();
    };

    /* -- loop ---------------------------------- */
    let last = 0;
    const loop = (ts) => {
      animId = requestAnimationFrame(loop);
      const dt = Math.min((ts - last) / 1000, 0.05);
      last = ts;
      time += dt;
      draw();
    };
    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      if (ro) ro.disconnect();
      if (interactive || parallax) window.removeEventListener('pointermove', onMove);
    };
  }, []);   // run once on mount; mouse/time handled by closure refs

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
        mixBlendMode,
      }}
    />
  );
}
