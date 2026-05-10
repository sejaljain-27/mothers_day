import { useEffect, useRef } from "react";

export function NaniStarsCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    const stars = [];

    function resize() {
      const rect = canvas.parentElement?.getBoundingClientRect();
      const w = rect?.width || window.innerWidth;
      const h = rect?.height || 800;
      canvas.width = w;
      canvas.height = h;
    }

    function spawn() {
      stars.length = 0;
      const n = Math.floor((canvas.width * canvas.height) / 18000);
      for (let i = 0; i < n; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 1.6 + 0.3,
          tw: Math.random() * Math.PI * 2,
          sp: Math.random() * 0.02 + 0.006,
          a: Math.random() * 0.5 + 0.15,
        });
      }
    }

    let t = 0;
    function frame() {
      t += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.tw += s.sp;
        const blink = (Math.sin(s.tw) + 1) * 0.5;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 246, 220, ${s.a * (0.4 + blink * 0.6)})`;
        ctx.arc(s.x, s.y + Math.sin((t + s.x) * 0.002) * 2, s.r * (0.85 + blink * 0.3), 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }

    resize();
    spawn();
    frame();
    const ro = new ResizeObserver(() => {
      resize();
      spawn();
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="nani-stars-canvas" aria-hidden />;
}
