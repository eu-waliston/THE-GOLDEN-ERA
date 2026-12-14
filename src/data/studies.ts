export type Kind = 'leque' | 'ziguezague' | 'chevron' | 'circulos' | 'losangos' | 'sol';
export interface Study { slug: string; name: string; kind: Kind; text: string[]; onde: string; uso: string; construcao: string; }
export const studies: Study[] = [
  { slug: 'estudo-leque', name: 'Leque', kind: 'leque',
    text: ['O leque é o emblema mais reconhecível do Art Déco. Uma série de raios parte de um único ponto e se abre em semicírculo, como um sol, um leque de mão ou o feixe de um holofote.', 'Aparece em fachadas, grades de elevador, letreiros de cinema e na decoração de saguões. A imagem comunica energia, ascensão e confiança no futuro, valores centrais da década.'],
    onde: 'Fachadas, grades e saguões de edifícios dos anos 1930.', uso: 'Hero de páginas, selos, aberturas de capítulo e capas.', construcao: 'Onze linhas partem do mesmo ponto, com 18° entre cada uma, fechadas por um arco.' },
  { slug: 'estudo-ziguezague', name: 'Ziguezague', kind: 'ziguezague',
    text: ['Em 1916, uma lei de zoneamento de Nova York obrigou os edifícios altos a recuar conforme subiam, para deixar a luz chegar à rua. O resultado foi a silhueta em degraus que virou símbolo da arquitetura da época.', 'Em ornamento, o ziguezague repete esse perfil em frisos, molduras e remates. Dá ritmo vertical e reforça a ideia de crescimento por etapas.'],
    onde: 'Edifícios com recuos escalonados e seus frisos decorativos.', uso: 'Molduras de seção, divisores e rodapés.', construcao: 'Cinco degraus sobem de cada lado até uma torre central com uma antena.' },
  { slug: 'estudo-chevron', name: 'Chevron', kind: 'chevron',
    text: ['O chevron é uma seta em V repetida. Em portas de elevador, pisos e tecidos, ele cria uma sensação de movimento sem nenhuma figura, só com a repetição de uma forma simples.', 'Nos impressos, aparecia em bordas e fundos de anúncio. Funciona bem como padrão porque pode se repetir por qualquer distância.'],
    onde: 'Portas de elevador, tecidos, vitrines e cartazes.', uso: 'Texturas de fundo, bordas de cartão e indicadores de direção.', construcao: 'Cinco V empilhados, com 12 unidades de distância vertical entre eles.' },
  { slug: 'estudo-circulos', name: 'Círculos', kind: 'circulos',
    text: ['Círculos concêntricos lembram rodas, engrenagens e discos. Ligavam-se à velocidade e à máquina, temas muito presentes no design de trens, automóveis e eletrodomésticos.', 'A cruz sobre os anéis dá ao conjunto a precisão de um instrumento de medição, a mesma mistura de ornamento e engenharia que define o estilo.'],
    onde: 'Relógios, rodas de carros, rádios e painéis de instrumentos.', uso: 'Ícones de carregamento, medalhões e botões ornamentais.', construcao: 'Cinco anéis com 8 unidades a menos de raio cada, cortados por uma cruz.' },
  { slug: 'estudo-losangos', name: 'Losangos', kind: 'losangos',
    text: ['A treliça de losangos aparece em pisos de mármore, vitrais e grades de metal forjado. A repetição de diamantes dá uma textura nobre e ordenada a superfícies grandes.', 'Em impressos, o padrão enchia fundos de página e molduras. Hoje é uma forma barata de criar riqueza visual sem imagens pesadas.'],
    onde: 'Pisos de saguão, grades de ferro e vitrais.', uso: 'Fundos de seção, painéis e padrões de página.', construcao: 'Uma grade 3 por 3 de losangos, todos com o mesmo tamanho e 28 unidades de distância.' },
  { slug: 'estudo-sol-nascente', name: 'Sol nascente', kind: 'sol',
    text: ['O sol nascente era a imagem do otimismo. Raios sobre uma linha de horizonte decoravam rádios, selos, vitrais e fachadas, e prometiam um novo dia depois da crise.', 'A composição é simples: um semicírculo, um horizonte e raios curtos. Por isso funciona tanto em tamanho grande, como ilustração, quanto pequeno, como selo.'],
    onde: 'Rádios, selos, vitrais e fachadas de teatros.', uso: 'Logotipos, favicons e fechamentos de página.', construcao: 'Sete raios a 22,5° de distância entre si, acima de um horizonte e de um semicírculo.' },
];
