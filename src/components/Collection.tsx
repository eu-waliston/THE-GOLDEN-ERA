import Section from './Section';
import Rule from './Rule';
import Motif from './Motif';
import { studies } from '../data/studies';
export default function Collection() {
  return (
    <Section id="collection" className="bg-verde">
      <Rule />
      <h2 className="h2">Collection</h2>
      <p className="max-w-[62ch]">Seis estudos geométricos, um para cada motivo recorrente da década. Abra uma placa para ver o estudo completo.</p>
      <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {studies.map((s, i) => (
          <a key={s.slug} href={`#${s.slug}`} className="group block border border-ouro bg-carvao p-2.5 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#A17B45]">
            <div className="grid aspect-[4/5] place-items-center border border-ouro/50 bg-verde"><Motif kind={s.kind} className="h-4/5 w-4/5 text-champagne transition-colors group-hover:text-ouro" /></div>
            <div className="px-1.5 pb-2 pt-3.5"><h3 className="font-disp text-xl font-semibold">{s.name}</h3><p className="mono">Estudo {i + 1} de {studies.length}</p></div>
          </a>
        ))}
      </div>
    </Section>
  );
}
