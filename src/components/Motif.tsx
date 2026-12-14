import type { ReactNode } from 'react';
import type { Kind } from '../data/studies';
const fan = (cx: number, cy: number, r0: number, r1: number, n: number) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = Math.PI * (1 - i / n);
    return <line key={i} x1={cx + r0 * Math.cos(a)} y1={cy - r0 * Math.sin(a)} x2={cx + r1 * Math.cos(a)} y2={cy - r1 * Math.sin(a)} />;
  });
export default function Motif({ kind, className }: { kind: Kind; className?: string }) {
  let c: ReactNode;
  switch (kind) {
    case 'leque': c = <>{fan(50, 90, 0, 42, 10)}<path d="M20 90A30 30 0 0 1 80 90" /></>; break;
    case 'ziguezague': c = <><path d="M15 90V70H30V55H42V40H58V55H70V70H85V90Z" /><path d="M42 40V22H58V40M50 22V8" /></>; break;
    case 'chevron': c = <>{[0, 1, 2, 3, 4].map(i => <path key={i} d={`M15 ${30 + i * 12}L50 ${15 + i * 12}L85 ${30 + i * 12}`} />)}</>; break;
    case 'circulos': c = <>{[38, 30, 22, 14, 6].map(r => <circle key={r} cx="50" cy="50" r={r} />)}<path d="M50 4V96M4 50H96" /></>; break;
    case 'losangos': c = <>{[0, 1, 2].flatMap(i => [0, 1, 2].map(j => { const x = 22 + i * 28, y = 22 + j * 28; return <path key={`${i}${j}`} d={`M${x} ${y - 14}L${x + 14} ${y}L${x} ${y + 14}L${x - 14} ${y}Z`} />; }))}</>; break;
    default: c = <><path d="M10 70H90M30 70A20 20 0 0 1 70 70" />{fan(50, 70, 26, 42, 8).slice(1, 8)}</>;
  }
  return <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">{c}</svg>;
}
