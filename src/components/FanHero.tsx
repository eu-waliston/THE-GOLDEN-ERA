import { motion, useReducedMotion } from 'framer-motion';
export default function FanHero() {
  const rm = useReducedMotion();
  const t = (delay: number) => ({ duration: rm ? 0 : 1.6, delay: rm ? 0 : delay });
  const pts = Array.from({ length: 25 }, (_, i) => { const a = Math.PI * (1 - i / 24); return [200 + 190 * Math.cos(a), 205 - 190 * Math.sin(a)]; });
  return (
    <svg viewBox="0 0 400 210" className="w-[min(560px,92vw)] stroke-ouro" fill="none" strokeWidth="1.2" aria-hidden="true">
      {pts.map(([x, y], i) => <motion.line key={i} x1="200" y1="205" x2={x} y2={y} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={t(i * 0.05)} />)}
      {[190, 150, 110, 70, 34].map((r, k) => <motion.path key={r} d={`M${200 - r} 205A${r} ${r} 0 0 1 ${200 + r} 205`} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={t(1 + k * 0.12)} />)}
      <line x1="10" y1="205" x2="390" y2="205" />
    </svg>
  );
}
