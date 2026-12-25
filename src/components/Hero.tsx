import { useEffect, useRef, useState } from 'react';
import { createRiverPainter } from '../utils/river';

export default function Hero() {
  const artwork = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);
  const [visible, setVisible] = useState(false);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const layer = canvas.current;
    if (!layer) return;
    const preference = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const update = () => setMotion(preference.matches);
    update();
    preference.addEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(layer);
    return () => {
      preference.removeEventListener('change', update);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!motion || !visible) return;
    const image = artwork.current;
    const context = canvas.current?.getContext('2d');
    if (!context || !image) return;
    const paintRiver = createRiverPainter(context, image);
    let frame: number;
    let last = performance.now();
    const tick = (now: number) => {
      const delta = now - last;
      if (delta >= 1000 / 30) {
        // Skip time spent in a background tab, keeping the scene continuous.
        elapsed.current += Math.min(delta, 80) / 1000;
        paintRiver(elapsed.current);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [motion, visible]);

  return (
    <section id="home" className="hero">
      <div className="river" aria-hidden="true">
        <img ref={artwork} src="/river-dusk.webp" width="1672" height="941" alt="" fetchPriority="high" />
        <canvas ref={canvas} width="1672" height="941" />
      </div>
      <div className="wrap introduction">
        <h1>Shariar Hasan</h1>
        <p>I build full stack systems and machine learning solutions.</p>
        <div className="actions">
          <a className="primary" href="#projects">View work</a>
          <a href="#contact">Get in touch</a>
        </div>
      </div>
    </section>
  );
}
