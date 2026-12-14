import Section from './Section';
import Rule from './Rule';
const pillars = [
  ['Art Déco', 'Simetria, molduras, linhas douradas e composições de inspiração arquitetônica.'],
  ['Design editorial', 'Títulos serifados, colunas de texto e hierarquia herdada de revistas impressas.'],
  ['Modernismo clássico', 'Estrutura simples, bom uso do espaço vazio e clareza em cada componente.'],
];
export default function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <Rule />
          <h2 className="h2">Uma época reinterpretada</h2>
          <p className="mb-4 max-w-[62ch]">The Golden Era não reproduz um site antigo. Parte da estética do Art Déco, do design editorial e do modernismo clássico e a traduz para uma interface contemporânea, rápida, acessível e responsiva.</p>
          <p className="max-w-[62ch]">A tecnologia evolui e as tendências passam. O design com identidade, intenção e propósito continua atual.</p>
        </div>
        <div>
          {pillars.map(([t, d]) => (
            <div key={t} className="border-l border-ouro py-5 pl-6 [&+&]:border-t [&+&]:border-t-ouro/30">
              <h3 className="font-disp text-xl font-semibold">{t}</h3>
              <p className="text-[.95rem] text-champagne">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
