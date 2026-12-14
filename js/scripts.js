
// Leque Art Déco do hero
(function () {
    var s = document.getElementById('fan'), x = 200, y = 205, h = '';
    for (var i = 0; i <= 24; i++) {
        var a = Math.PI * (1 - i / 24), X = x + 190 * Math.cos(a), Y = y - 190 * Math.sin(a);
        h += '<line x1="' + x + '" y1="' + y + '" x2="' + X.toFixed(1) + '" y2="' + Y.toFixed(1) + '" style="--l:200;--d:' + (i * .05).toFixed(2) + 's"/>';
    }
    [190, 150, 110, 70, 34].forEach(function (r, k) { h += '<path d="M' + (x - r) + ' ' + y + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + r) + ' ' + y + '" style="--l:' + Math.round(r * 3.2) + ';--d:' + (1 + k * .12) + 's"/>'; });
    h += '<line x1="10" y1="205" x2="390" y2="205" style="--l:400;--d:1.4s"/>';
    s.innerHTML = h;
})();
// Placas
var P = [
    ['Leque', 'O motivo-assinatura da década: raios que partem de um ponto e sugerem energia e ascensão.', function () { var r = ''; for (var i = 0; i <= 10; i++) { var a = Math.PI * (1 - i / 10); r += '<line x1="50" y1="90" x2="' + (50 + 42 * Math.cos(a)).toFixed(1) + '" y2="' + (90 - 42 * Math.sin(a)).toFixed(1) + '"/>'; } return r + '<path d="M20 90A30 30 0 0 1 80 90"/>'; }],
    ['Ziguezague', 'Degraus escalonados, como o topo dos edifícios que redefiniram o horizonte urbano.', function () { return '<path d="M15 90V70H30V55H42V40H58V55H70V70H85V90Z"/><path d="M42 40V22H58V40M50 22V8"/>'; }],
    ['Chevron', 'Setas empilhadas que aparecem em portas de elevador, tecidos e vitrines.', function () { var r = ''; for (var i = 0; i < 5; i++)r += '<path d="M15 ' + (30 + i * 12) + 'L50 ' + (15 + i * 12) + 'L85 ' + (30 + i * 12) + '"/>'; return r; }],
    ['Círculos', 'Anéis concêntricos e rodas dentadas, símbolos de velocidade e do mundo maquinal.', function () { var r = '';[38, 30, 22, 14, 6].forEach(function (c) { r += '<circle cx="50" cy="50" r="' + c + '"/>'; }); return r + '<path d="M50 4V96M4 50H96"/>'; }],
    ['Losangos', 'Treliças de diamantes, usadas em pisos de mármore e grades de metal forjado.', function () { var r = ''; for (var i = 0; i < 3; i++)for (var j = 0; j < 3; j++) { var cx = 22 + i * 28, cy = 22 + j * 28; r += '<path d="M' + cx + ' ' + (cy - 14) + 'L' + (cx + 14) + ' ' + cy + 'L' + cx + ' ' + (cy + 14) + 'L' + (cx - 14) + ' ' + cy + 'Z"/>'; } return r; }],
    ['Sol nascente', 'Raios sobre o horizonte, imagem de otimismo muito usada em rádios, selos e vitrais.', function () { var r = '<path d="M10 70H90M30 70A20 20 0 0 1 70 70"/>'; for (var i = 1; i < 8; i++) { var a = Math.PI * (1 - i / 8); r += '<line x1="' + (50 + 26 * Math.cos(a)).toFixed(1) + '" y1="' + (70 - 26 * Math.sin(a)).toFixed(1) + '" x2="' + (50 + 42 * Math.cos(a)).toFixed(1) + '" y2="' + (70 - 42 * Math.sin(a)).toFixed(1) + '"/>'; } return r; }]
];
var SL = ['estudo-leque', 'estudo-ziguezague', 'estudo-chevron', 'estudo-circulos', 'estudo-losangos', 'estudo-sol-nascente'];
var X = [
    { t: ['O leque é o emblema mais reconhecível do Art Déco. Uma série de raios parte de um único ponto e se abre em semicírculo, como um sol, um leque de mão ou o feixe de um holofote.', 'Aparece em fachadas, grades de elevador, letreiros de cinema e na decoração de saguões. A imagem comunica energia, ascensão e confiança no futuro, valores centrais da década.'], o: 'Fachadas, grades e saguões de edifícios dos anos 1930.', u: 'Hero de páginas, selos, aberturas de capítulo e capas.', c: 'Onze linhas partem do mesmo ponto, com 18° entre cada uma, fechadas por um arco.' },
    { t: ['Em 1916, uma lei de zoneamento de Nova York obrigou os edifícios altos a recuar conforme subiam, para deixar a luz chegar à rua. O resultado foi a silhueta em degraus que virou símbolo da arquitetura da época.', 'Em ornamento, o ziguezague repete esse perfil em frisos, molduras e remates. Dá ritmo vertical e reforça a ideia de crescimento por etapas.'], o: 'Edifícios com recuos escalonados e seus frisos decorativos.', u: 'Molduras de seção, divisores e rodapés.', c: 'Cinco degraus sobem de cada lado até uma torre central com uma antena.' },
    { t: ['O chevron é uma seta em V repetida. Em portas de elevador, pisos e tecidos, ele cria uma sensação de movimento sem nenhuma figura, só com a repetição de uma forma simples.', 'Nos impressos, aparecia em bordas e fundos de anúncio. Funciona bem como padrão porque pode se repetir por qualquer distância.'], o: 'Portas de elevador, tecidos, vitrines e cartazes.', u: 'Texturas de fundo, bordas de cartão e indicadores de direção.', c: 'Cinco V empilhados, com 12 unidades de distância vertical entre eles.' },
    { t: ['Círculos concêntricos lembram rodas, engrenagens e discos. Ligavam-se à velocidade e à máquina, temas muito presentes no design de trens, automóveis e eletrodomésticos.', 'A cruz sobre os anéis dá ao conjunto a precisão de um instrumento de medição, a mesma mistura de ornamento e engenharia que define o estilo.'], o: 'Relógios, rodas de carros, rádios e painéis de instrumentos.', u: 'Ícones de carregamento, medalhões e botões ornamentais.', c: 'Cinco anéis com 8 unidades a menos de raio cada, cortados por uma cruz.' },
    { t: ['A treliça de losangos aparece em pisos de mármore, vitrais e grades de metal forjado. A repetição de diamantes dá uma textura nobre e ordenada a superfícies grandes.', 'Em impressos, o padrão enchia fundos de página e molduras. Hoje é uma forma barata de criar riqueza visual sem imagens pesadas.'], o: 'Pisos de saguão, grades de ferro e vitrais.', u: 'Fundos de seção, painéis e padrões de página.', c: 'Uma grade 3 por 3 de losangos, todos com o mesmo tamanho e 28 unidades de distância.' },
    { t: ['O sol nascente era a imagem do otimismo. Raios sobre uma linha de horizonte decoravam rádios, selos, vitrais e fachadas, e prometiam um novo dia depois da crise.', 'A composição é simples: um semicírculo, um horizonte e raios curtos. Por isso funciona tanto em tamanho grande, como ilustração, quanto pequeno, como selo.'], o: 'Rádios, selos, vitrais e fachadas de teatros.', u: 'Logotipos, favicons e fechamentos de página.', c: 'Sete raios a 22,5° de distância entre si, acima de um horizonte e de um semicírculo.' }
];
var g = document.getElementById('grid');
P.forEach(function (p, i) {
    var b = document.createElement('a'); b.className = 'plate'; b.href = '#' + SL[i];
    b.innerHTML = '<div class="art"><svg viewBox="0 0 100 100" aria-hidden="true">' + p[2]() + '</svg></div><div class="cap"><h3>' + p[0] + '</h3><p class="mono">Estudo ' + (i + 1) + ' de ' + P.length + '</p></div>'; g.appendChild(b);
});
var S = document.getElementById('study'), M = document.getElementById('site');
function render(i) {
    var p = P[i], x = X[i], n = P.length, a = (i + n - 1) % n, b = (i + 1) % n;
    S.innerHTML = '<div class="wrap"><a class="back mono" href="#collection">Voltar à Collection</a><div class="rule"><i></i><i></i><i></i></div><div class="two"><div class="sart"><svg viewBox="0 0 100 100" role="img" aria-label="Estudo geométrico: ' + p[0] + '">' + p[2]() + '</svg></div><div><p class="mono">Estudo ' + (i + 1) + ' de ' + n + '</p><h2>' + p[0] + '</h2>' + x.t.map(function (s) { return '<p>' + s + '</p>'; }).join('') + '<dl class="facts"><dt>ONDE APARECIA</dt><dd>' + x.o + '</dd><dt>USO NO SITE</dt><dd>' + x.u + '</dd><dt>CONSTRUÇÃO</dt><dd>' + x.c + '</dd></dl></div></div><div class="pager"><a href="#' + SL[a] + '">Anterior: ' + P[a][0] + '</a><a href="#' + SL[b] + '">Próximo: ' + P[b][0] + '</a></div></div>';
}
// Menu ativo
var L = [].slice.call(document.querySelectorAll('nav a'));
var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) L.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); }); }); }, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section').forEach(function (s) { io.observe(s); });
// Contato
document.getElementById('send').onclick = function () {
    var n = document.getElementById('n').value.trim(), e = document.getElementById('e').value.trim(), o = document.getElementById('ok');
    if (!n || !/^\S+@\S+\.\S+$/.test(e)) { o.textContent = 'Informe seu nome e um e-mail válido para enviar.'; return; }
    o.textContent = 'Mensagem enviada, ' + n + '. Responderemos em breve.';
};
// Rotas: #estudo-... abre uma página própria; os demais hashes rolam até a seção
function route(first) {
    var h = location.hash.slice(1), i = SL.indexOf(h);
    if (i > -1) {
        render(i); M.hidden = true; S.hidden = false; window.scrollTo(0, 0); document.title = P[i][0] + ' | The Golden Era';
        L.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#collection'); });
    }
    else {
        var was = M.hidden; M.hidden = false; S.hidden = true; document.title = 'The Golden Era';
        if (was || first) { var el = h && document.getElementById(h); if (el) el.scrollIntoView(); else if (was) window.scrollTo(0, 0); }
    }
}
addEventListener('hashchange', function () { route(); }); route(true);
