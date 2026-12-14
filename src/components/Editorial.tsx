import Section from './Section';
export default function Editorial() {
  return (
    <Section id="editorial">
      <article className="border border-ouro bg-marfim p-6 text-carvao outline outline-1 -outline-offset-[10px] outline-ouro sm:p-14">
        <div className="mono mb-8 flex flex-wrap justify-between gap-3 border-y-[3px] border-double border-carvao py-2 !text-carvao"><span>Edição Nº 1</span><span>Primavera, 1937</span><span>Preço: um tostão</span></div>
        <h2 className="h2 max-w-[18ch] font-semibold">A cidade vertical e a arte de ornamentar</h2>
        <div className="text-justify text-[.95rem] leading-[1.75] [column-gap:36px] [column-rule:1px_solid_rgba(23,25,22,.35)] md:columns-3 [&>p]:mb-4 [&>p:first-child]:first-letter:float-left [&>p:first-child]:first-letter:pr-2.5 [&>p:first-child]:first-letter:font-disp [&>p:first-child]:first-letter:text-7xl [&>p:first-child]:first-letter:font-semibold [&>p:first-child]:first-letter:leading-[.8] [&>p:first-child]:first-letter:text-bordo">
          <p>Nos anos 1930, os arranha-céus mudaram o horizonte das grandes cidades. Sua silhueta escalonada, os frisos metálicos e os saguões revestidos de mármore transformaram a arquitetura em espetáculo público, e a mesma linguagem logo chegou às capas de revista, aos cartazes e às embalagens.</p>
          <blockquote className="my-5 break-inside-avoid border-y border-bordo py-3.5 text-center font-disp text-xl italic text-bordo">Ornamento com método: cada linha dourada tem um motivo.</blockquote>
          <p>O design editorial da época organizava a página em colunas firmes, com títulos de alto contraste e fotografias em preto e branco. O leitor sabia por onde começar e para onde ir, sem precisar de instruções.</p>
          <p>Hoje, a tarefa é a mesma em outro meio: unir beleza e função. Esta edição digital mantém a hierarquia da imprensa clássica, mas respeita o teclado, o contraste e a tela pequena do celular.</p>
        </div>
      </article>
    </Section>
  );
}
