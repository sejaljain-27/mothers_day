import { useEffect, useRef } from "react";

function rand(min, max) {
  return min + Math.random() * (max - min);
}

export function HeartsCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;

    const hearts = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    class Heart {
      constructor() {
        this.reset(true);
      }
      reset(initial) {
        this.x = rand(0, canvas.width || window.innerWidth);
        this.y = initial ? rand(0, canvas.height || window.innerHeight) : canvas.height + 20;
        this.r = rand(10, 22);
        this.speed = rand(0.25, 0.95);
        this.wobble = rand(0, Math.PI * 2);
        this.wobbleSpeed = rand(0.008, 0.028);
        this.alpha = rand(0.12, 0.35);
        this.hue = rand(330, 360);
      }
      step() {
        this.y -= this.speed;
        this.wobble += this.wobbleSpeed;
        this.x += Math.sin(this.wobble) * 0.6;
        if (this.y < -40) this.reset(false);
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = `hsl(${this.hue} 70% 72%)`;
        ctx.translate(this.x, this.y);
        const s = this.r / 16;
        ctx.scale(s, s);
        ctx.beginPath();
        const topCurveHeight = 12;
        ctx.moveTo(0, topCurveHeight + 4);
        ctx.bezierCurveTo(0, 0, -16, 0, -16, topCurveHeight);
        ctx.bezierCurveTo(-16, 22, 0, 30, 0, 44);
        ctx.bezierCurveTo(0, 30, 16, 22, 16, topCurveHeight);
        ctx.bezierCurveTo(16, 0, 0, 0, 0, topCurveHeight + 4);
        ctx.fill();
        ctx.restore();
      }
    }

    function initList() {
      hearts.length = 0;
      const count = Math.min(70, Math.floor((canvas.width * canvas.height) / 22000));
      for (let i = 0; i < count; i++) hearts.push(new Heart());
    }

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const h of hearts) {
        h.step();
        h.draw();
      }
      raf = requestAnimationFrame(frame);
    }

    resize();
    initList();
    frame();

    const onResize = () => {
      resize();
      initList();
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="particles-canvas" aria-hidden />;
}
