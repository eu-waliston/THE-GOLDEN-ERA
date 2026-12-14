import { useEffect, useRef } from 'react';
import Section from '../components/Section';
import Rule from '../components/Rule';
import Motif from '../components/Motif';
import { studies, type Study } from '../data/studies';
export default function StudyPage({ study }: { study: Study }) {
  const h = useRef<HTMLHeadingElement>(null);
  useEffect(() => { h.current?.focus({ preventScroll: true }); }, [study.slug]);
  const i = studies.indexOf(study), n = studies.length, prev = studies[(i + n - 1) % n], next = studies[(i + 1) % n];
  const facts: [string, string][] = [['ONDE APARECIA', study.onde], ['USO NO SITE', study.uso], ['CONSTRUÇÃO', study.construcao]];
  return (
    <Section id="study">
      <a href="#collection" className="mono mb-7 inline-block border-b border-ouro pb-0.5">Voltar à Collection</a>
      <Rule />
      <div className="grid gap-12 md:grid-cols-2">
        <div className="border border-ouro bg-verde p-3 outline outline-1 -outline-offset-[7px] outline-ouro/50">
          <Motif kind={study.kind} className="aspect-square h-auto w-full text-champagne" />
        </div>
        <div>
          <p className="mono">Estudo {i + 1} de {n}</p>
          <h2 ref={h} tabIndex={-1} className="h2">{study.name}</h2>
          {study.text.map(t => <p key={t} className="mb-4 max-w-[62ch]">{t}</p>)}
          <dl className="mt-7">
            {facts.map(([k, v]) => <div key={k}><dt className="mono mt-4">{k}</dt><dd className="border-b border-ouro/30 pb-3.5 text-[.95rem]">{v}</dd></div>)}
          </dl>
        </div>
      </div>
      <div className="mt-16 flex flex-wrap justify-between gap-4 border-t-[3px] border-double border-ouro pt-6">
        <a className="mono hover:text-marfim" href={`#${prev.slug}`}>Anterior: {prev.name}</a>
        <a className="mono hover:text-marfim" href={`#${next.slug}`}>Próximo: {next.name}</a>
      </div>
    </Section>
  );
}
