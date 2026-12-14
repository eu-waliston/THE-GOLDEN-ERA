import type { ReactNode } from 'react';
export default function Section({ id, className = '', children }: { id: string; className?: string; children: ReactNode }) {
  return <section id={id} className={`py-20 sm:py-32 ${className}`}><div className="wrap">{children}</div></section>;
}
