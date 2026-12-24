/* ===== TEORIA — 9º ano, capítulos 27 (plano cartesiano) e 28 (volume de sólidos) ===== */
function g9Cap(c,k,tot,antes){return '<p class="small muted"><b>Capítulo '+c+'</b> · parte '+k+' de '+tot+(antes?' · '+antes:'')+'</p>';}
var G9_VEJA='<a href="#/assunto/';

TEORIA['c27-figuras']=`${g9Cap(27,1,5)}
<h3>O mapa: eixos, origem e quadrantes</h3>
<p>O plano cartesiano tem dois eixos que se cruzam em 90°: o <b>eixo x</b> (horizontal, das <b>abscissas</b>) e o <b>eixo y</b> (vertical, das <b>ordenadas</b>). O cruzamento é a <b>origem (0, 0)</b>. Os eixos dividem o plano em <b>4 quadrantes</b>:</p>
${g9Plano({q:1,lim:[-4,4,-4,4],r:'Plano cartesiano com os quatro quadrantes e os sinais de x e y em cada um'})}
<p>Todo ponto tem um endereço <b>(x, y)</b>: primeiro o x, depois o y.</p>
<h3>Caso 1 — Marcar um ponto</h3>
<div class="ex">Marcar A(−3, 2): saia da origem, ande <b>3 para a esquerda</b> e <b>2 para cima</b>.<br>Marcar B(4, −1): ande <b>4 para a direita</b> e <b>1 para baixo</b>.${g9Plano({P:[{p:[-3,2],t:'A'},{p:[4,-1],t:'B'}],S:[{a:[0,0],b:[-3,0],c:G9_VD,d:1,w:2},{a:[-3,0],b:[-3,2],c:G9_VD,d:1,w:2},{a:[0,0],b:[4,0],c:G9_AZ,d:1,w:2},{a:[4,0],b:[4,-1],c:G9_AZ,d:1,w:2}],lim:[-4,4,-3,3],m:260,r:'Pontos A(−3, 2) e B(4, −1) com o caminho desde a origem'})}</div>
<h3>Caso 2 — Pontos em cima dos eixos</h3>
<div class="ex">(5, 0): não sobe nem desce → está <b>sobre o eixo x</b>.<br>(0, −2): não anda para os lados → está <b>sobre o eixo y</b>.<br>Esses pontos <b>não</b> pertencem a nenhum quadrante.</div>
<h3>Caso 3 — Segmentos horizontais, verticais e inclinados</h3>
<table class="t"><tr><th>Olhe as pontas</th><th>Segmento</th></tr><tr><td><b>y</b> iguais: (1, 3) e (6, 3)</td><td><b>Horizontal</b>, paralelo ao eixo x</td></tr><tr><td><b>x</b> iguais: (2, −1) e (2, 4)</td><td><b>Vertical</b>, paralelo ao eixo y</td></tr><tr><td>tudo diferente: (0, 1) e (4, 3)</td><td><b>Inclinado</b></td></tr></table>
<h3>Caso 4 — Desenhar um polígono</h3>
<div class="ex">A(1, 1), B(6, 1), C(5, 4) e D(2, 4):<ol><li>Marque os quatro pontos.</li><li>Ligue <b>na ordem das letras</b>: A → B → C → D.</li><li>Volte ao A para fechar.</li></ol>AB e CD são horizontais (paralelos) e têm medidas diferentes: é um <b>trapézio</b>.${g9Plano({G:[[1,1],[6,1],[5,4],[2,4]],P:g9Let([[1,1],[6,1],[5,4],[2,4]]),m:230,r:'Trapézio ABCD no plano cartesiano'})}</div>
<h3>Caso 5 — Achar o vértice que falta</h3>
<div class="ex">Retângulo com A(1, 1), B(5, 1) e C(5, 4). Onde fica D?<br>D está na <b>coluna do A</b> (x = 1) e na <b>altura do C</b> (y = 4) → <b>D(1, 4)</b>.</div>
<h3>Erros comuns</h3><ul><li>Trocar a ordem: (2, 5) e (5, 2) são pontos <b>diferentes</b>.</li><li>Ligar os pontos fora da ordem das letras: a figura sai cruzada.</li><li>Dizer que (0, 4) está no 1º quadrante. Ele está no eixo y.</li></ul>`;

TEORIA['c27-distancia']=`${g9Cap(27,2,5,'antes, revise '+G9_VEJA+'pitagoras">Teorema de Pitágoras</a>')}
<h3>A ideia</h3>
<p>Distância é o <b>comprimento do segmento</b> que liga os dois pontos. Antes de calcular, veja se ele é horizontal, vertical ou inclinado.</p>
<h3>Caso 1 — Segmento horizontal (mesmo y)</h3>
<div class="ex">A(−2, 3) e B(5, 3): subtraia os <b>x</b>, o maior menos o menor.<br>d = 5 − (−2) = 5 + 2 = <b>7 u</b>.</div>
<h3>Caso 2 — Segmento vertical (mesmo x)</h3>
<div class="ex">A(4, −1) e B(4, 5): subtraia os <b>y</b>.<br>d = 5 − (−1) = 5 + 1 = <b>6 u</b>.</div>
<p class="small muted">“u” quer dizer unidade: o tamanho de um quadradinho.</p>
<h3>Caso 3 — Segmento inclinado (Pitágoras)</h3>
<p>Desenhe os dois catetos: um horizontal e um vertical. A distância é a <b>hipotenusa</b>.</p>
<div class="ex">A(1, 1) e B(5, 4):${g9Plano({S:[{a:[1,1],b:[5,1],c:G9_LA,d:1,w:2.2,t:'4',dy:12},{a:[5,1],b:[5,4],c:G9_VD,d:1,w:2.2,t:'3',dx:11},{a:[1,1],b:[5,4],t:'5',dx:-7,dy:-9}],P:[{p:[1,1],t:'A'},{p:[5,4],t:'B'}],m:240,r:'Segmento AB com catetos 4 e 3 e hipotenusa 5'})}<ol><li>No x: 5 − 1 = <b>4</b>.</li><li>No y: 4 − 1 = <b>3</b>.</li><li>d² = 4² + 3² = 16 + 9 = 25 → d = √25 = <b>5 u</b>.</li></ol></div>
<h3>A fórmula</h3>
<p class="big"><b>d = √[(x₂ − x₁)² + (y₂ − y₁)²]</b></p>
<p>É só o Pitágoras escrito de uma vez. Não importa qual ponto vem primeiro: ao elevar ao quadrado, o resultado fica sempre positivo.</p>
<h3>Caso 4 — Com números negativos</h3>
<div class="ex">A(−3, 2) e B(2, −10):<ol><li>x: 2 − (−3) = 5</li><li>y: −10 − 2 = −12</li><li>d² = 5² + (−12)² = 25 + 144 = 169 → <b>d = 13 u</b>.</li></ol></div>
<h3>Caso 5 — Quando a raiz não é exata</h3>
<div class="ex">A(0, 1) e B(2, 5): d² = 2² + 4² = 20 → d = √20 = √(4 × 5) = <b>2√5 u</b> ≈ 4,47 u.</div>
<h3>Caso 6 — Classificar um triângulo pelos lados</h3>
<div class="ex">A(0, 0), B(6, 0) e C(3, 5):<br>AB = 6. AC² = 3² + 5² = 34. BC² = 3² + 5² = 34.<br>AC = BC e AB é diferente → <b>isósceles</b>.</div>
<h3>Erros comuns</h3><ul><li>Somar os catetos: de A até B “em linha reta” não é 4 + 3 = 7, é 5.</li><li>Errar o sinal: 5 − (−2) é <b>5 + 2</b>.</li><li>Parar no d² = 25 e esquecer de tirar a raiz.</li></ul>`;

TEORIA['c27-ponto-medio']=`${g9Cap(27,3,5)}
<h3>O que é</h3>
<p>O <b>ponto médio M</b> fica exatamente no meio do segmento: a distância de A até M é igual à de M até B.</p>
${g9Plano({S:[{a:[-2,1],b:[4,5]}],P:[{p:[-2,1],t:'A'},{p:[4,5],t:'B'},{p:[1,3],t:'M',c:G9_VD}],m:240,r:'Segmento AB com o ponto médio M(1, 3)'})}
<h3>Como calcular</h3>
<p>É a <b>média das coordenadas</b>: média dos x e média dos y, separadamente.</p>
<p class="big"><b>M = ( {x₁ + x₂/2} , {y₁ + y₂/2} )</b></p>
<h3>Caso 1 — Achar o ponto médio</h3>
<div class="ex">A(−2, 1) e B(4, 5):<ol><li>x: (−2 + 4) ÷ 2 = 2 ÷ 2 = <b>1</b></li><li>y: (1 + 5) ÷ 2 = 6 ÷ 2 = <b>3</b></li><li><b>M(1, 3)</b></li></ol></div>
<h3>Caso 2 — Quando dá número com vírgula</h3>
<div class="ex">A(1, 2) e B(4, 8): x = 5 ÷ 2 = 2,5 e y = 10 ÷ 2 = 5 → <b>M(2,5; 5)</b>.<br>Com vírgula decimal, separe o x do y com <b>ponto e vírgula</b> para não confundir.</div>
<h3>Caso 3 — Tenho o meio e uma ponta: achar a outra</h3>
<div class="ex">A(1, 2) e M(4, 3). Quem é B?<br>De A até M: x aumentou 3 e y aumentou 1. <b>Repita o mesmo passo</b> a partir de M:<br>B(4 + 3, 3 + 1) = <b>B(7, 4)</b>.<br>Confira: média de 1 e 7 é 4 ✓ média de 2 e 4 é 3 ✓</div>
<h3>Caso 4 — Onde o ponto médio aparece</h3>
<ul><li><b>Centro do retângulo</b>: onde as diagonais se cruzam = ponto médio de uma diagonal.</li><li><b>Centro da circunferência</b> = ponto médio do diâmetro.</li><li><b>Mediana do triângulo</b>: liga um vértice ao ponto médio do lado oposto.</li></ul>
<h3>Caso 5 — Medida de uma mediana (junta tudo)</h3>
<div class="ex">A(0, 0), B(2, 6) e C(4, 2). Quanto mede a mediana AM?<ol><li>M é o meio de BC: x = (2 + 4) ÷ 2 = 3 e y = (6 + 2) ÷ 2 = 4 → M(3, 4).</li><li>Distância de A até M: AM² = 3² + 4² = 25 → <b>AM = 5 u</b>.</li></ol></div>
<h3>Erros comuns</h3><ul><li><b>Subtrair</b> em vez de somar: no ponto médio é <b>soma</b> ÷ 2; na distância é subtração.</li><li>Esquecer de dividir por 2.</li><li>Misturar x com y na mesma conta.</li></ul>`;

TEORIA['c27-perimetro-area']=`${g9Cap(27,4,5)}
<h3>Perímetro × área</h3>
<table class="t"><tr><td><b>Perímetro</b></td><td>O contorno: <b>some todos os lados</b>. Unidade: u.</td></tr><tr><td><b>Área</b></td><td>O espaço de dentro: quantos quadradinhos cabem. Unidade: u².</td></tr></table>
<h3>Passo a passo para qualquer questão</h3>
<ol><li>Marque os pontos e desenhe a figura.</li><li>Lados horizontais e verticais: subtraia as coordenadas.</li><li>Lados inclinados: use Pitágoras.</li><li>Some os lados (perímetro) ou use a fórmula da figura (área).</li></ol>
<table class="t"><tr><th>Figura</th><th>Área</th></tr><tr><td>Quadrado</td><td>lado × lado</td></tr><tr><td>Retângulo</td><td>base × altura</td></tr><tr><td>Triângulo</td><td>{base × altura/2}</td></tr><tr><td>Losango</td><td>{diagonal maior × diagonal menor/2}</td></tr><tr><td>Trapézio</td><td>{(base maior + base menor) × altura/2}</td></tr></table>
<h3>Caso 1 — Retângulo e quadrado</h3>
<div class="ex">A(1, 1), B(6, 1), C(6, 4), D(1, 4): base 6 − 1 = 5 e altura 4 − 1 = 3.<br>Perímetro = 5 + 3 + 5 + 3 = <b>16 u</b>. Área = 5 × 3 = <b>15 u²</b>.</div>
<h3>Caso 2 — Triângulo</h3>
<div class="ex">A(0, 0), B(6, 0), C(3, 4):${g9Plano({G:[[0,0],[6,0],[3,4]],P:g9Let([[0,0],[6,0],[3,4]]),S:[{a:[3,4],b:[3,0],c:G9_LA,d:1,w:2}],m:210,r:'Triângulo ABC com a altura tracejada'})}Base AB = 6. Altura = 4 (na vertical, de C até AB).<br><b>Área</b> = 6 × 4 ÷ 2 = <b>12 u²</b>.<br><b>Perímetro:</b> AC² = 3² + 4² = 25 → AC = 5, e BC também mede 5. Total: 6 + 5 + 5 = <b>16 u</b>.</div>
<h3>Caso 3 — Losango</h3>
<div class="ex">A(−4, 0), B(0, −3), C(4, 0), D(0, 3):${g9Plano({G:[[-4,0],[0,-3],[4,0],[0,3]],P:g9Let([[-4,0],[0,-3],[4,0],[0,3]]),m:230,r:'Losango ABCD com diagonais sobre os eixos'})}Diagonais: AC = 8 e BD = 6 → área = 8 × 6 ÷ 2 = <b>24 u²</b>.<br>Lado: 4² + 3² = 25 → 5. Perímetro = 4 × 5 = <b>20 u</b>.</div>
<h3>Caso 4 — Trapézio</h3>
<div class="ex">A(0, 0), B(8, 0), C(6, 3), D(2, 3): base maior 8, base menor 6 − 2 = 4, altura 3.<br>Área = (8 + 4) × 3 ÷ 2 = 36 ÷ 2 = <b>18 u²</b>.</div>
<h3>Caso 5 — Figura composta</h3>
<div class="ex">Corte em pedaços conhecidos, calcule cada um e <b>some</b>.${g9Plano({G:[[0,0],[6,0],[6,2],[3,2],[3,5],[0,5]],S:[{a:[0,2],b:[3,2],c:G9_LA,d:1,w:2.2}],m:210,r:'Figura em L cortada em dois retângulos'})}Retângulo de baixo: 6 × 2 = 12. Retângulo de cima: 3 × 3 = 9.<br>Área total = 12 + 9 = <b>21 u²</b>.</div>
<h3>Caso 6 — Quadrado inclinado</h3>
<div class="ex">Se o lado anda 3 no x e 1 no y, então lado² = 3² + 1² = 10. A área do quadrado é lado², ou seja, <b>10 u²</b>. Nem precisa da raiz!</div>
<h3>Erros comuns</h3><ul><li>Contar os quadradinhos de um lado <b>inclinado</b>. A diagonal do quadradinho mede √2, não 1.</li><li>Usar o lado inclinado como altura. A altura faz 90° com a base.</li><li>Esquecer o ÷ 2 no triângulo, no losango e no trapézio.</li></ul>`;

TEORIA['c27-escalas']=`${g9Cap(27,5,5)}
<h3>O que é escala</h3>
<p class="big"><b>Escala = {medida no desenho/medida real}</b></p>
<p>As duas medidas têm que estar na <b>mesma unidade</b>. Escala <b>1 : 100</b> (leia “um para cem”) quer dizer: 1 cm no desenho vale 100 cm, ou seja, <b>1 m na realidade</b>.</p>
<table class="t"><tr><th>Escala</th><th>1 cm no desenho vale</th><th>Onde aparece</th></tr><tr><td>1 : 50</td><td>50 cm = 0,5 m</td><td>planta de casa</td></tr><tr><td>1 : 200</td><td>200 cm = 2 m</td><td>planta de prédio</td></tr><tr><td>1 : 100.000</td><td>100.000 cm = 1 km</td><td>mapa</td></tr></table>
<h3>Caso 1 — Do desenho para o real (multiplique)</h3>
<div class="ex">Mapa 1 : 500.000, distância de 4 cm.<br>4 × 500.000 = 2.000.000 cm = 20.000 m = <b>20 km</b>.<br>Atalho: cm → km é ÷ 100.000. Então 1 cm vale 5 km, e 4 × 5 = 20 km.</div>
<h3>Caso 2 — Do real para o desenho (divida)</h3>
<div class="ex">Parede de 6 m na escala 1 : 50.<br>6 m = 600 cm → 600 ÷ 50 = <b>12 cm</b> no desenho.</div>
<h3>Caso 3 — Descobrir a escala</h3>
<div class="ex">Um muro de 20 m aparece com 5 cm.<br>20 m = 2.000 cm → {5/2.000} = {1/400} → escala <b>1 : 400</b>.</div>
<h3>Caso 4 — Escala no plano cartesiano</h3>
<div class="ex">Cada unidade do plano vale 10 km. Cidades A(1, 2) e B(4, 6):<br>no plano, d² = 3² + 4² = 25 → d = 5 unidades. Na realidade, 5 × 10 = <b>50 km</b>.</div>
<h3>Caso 5 — Área com escala</h3>
<div class="ex">Quarto de 6 cm × 8 cm numa planta 1 : 50.<br><b>Primeiro converta os lados:</b> 6 × 50 = 300 cm = 3 m e 8 × 50 = 400 cm = 4 m.<br>Área real = 3 × 4 = <b>12 m²</b>.</div>
<h3>Caso 6 — Escala de ampliação</h3>
<div class="ex">Na escala <b>5 : 1</b> o desenho é 5 vezes <b>maior</b> que o objeto. Formiga desenhada com 4 cm = 40 mm → real: 40 ÷ 5 = <b>8 mm</b>.</div>
<h3>Erros comuns</h3><ul><li>Misturar unidades (cm com m) na mesma fração.</li><li>Achar que 1 : 1.000 mostra <b>mais</b> detalhes que 1 : 50. É o contrário: quanto maior o segundo número, menor o desenho.</li><li>Multiplicar a <b>área</b> direto pela escala. Converta os lados primeiro.</li></ul>`;

TEORIA['c28-solidos']=`${g9Cap(28,1,6)}
<h3>As partes de um sólido</h3>
<ul><li><b>Faces</b>: as “paredes” planas. A <b>base</b> também é uma face.</li><li><b>Arestas</b>: as quinas, onde duas faces se encontram.</li><li><b>Vértices</b>: as pontas, onde as arestas se encontram.</li><li><b>Altura</b>: a distância entre as bases (ou do vértice até a base), sempre em 90°.</li></ul>
<h3>Prisma</h3>
<p>Tem <b>duas bases</b> iguais e paralelas. No prisma reto, as faces laterais são retângulos. O nome vem da base: triangular, pentagonal, hexagonal…</p>
${g9Solido(5,'prisma',0,'base',' com uma das bases pintada')}<p class="small muted" style="text-align:center">Prisma pentagonal (uma das bases em laranja)</p>
<h3>Pirâmide</h3>
<p>Tem <b>uma base só</b>, e todas as faces laterais são triângulos que se encontram no <b>vértice</b>.</p>
${g9Solido(4,'piramide',0,'altura',' com a altura marcada')}<p class="small muted" style="text-align:center">Pirâmide quadrangular (altura em laranja)</p>
<h3>Caso 1 — Contar faces, vértices e arestas</h3>
<p>Seja <b>n</b> o número de lados da base:</p>
<table class="t"><tr><th></th><th>Prisma</th><th>Pirâmide</th></tr><tr><td><b>Faces</b></td><td>n + 2</td><td>n + 1</td></tr><tr><td><b>Vértices</b></td><td>2n</td><td>n + 1</td></tr><tr><td><b>Arestas</b></td><td>3n</td><td>2n</td></tr></table>
<div class="ex">Prisma hexagonal (n = 6): 8 faces, 12 vértices e 18 arestas.<br>Pirâmide hexagonal (n = 6): 7 faces, 7 vértices e 12 arestas.</div>
<p class="tip">Para conferir: <b>vértices − arestas + faces = 2</b>. No prisma hexagonal: 12 − 18 + 8 = 2 ✓</p>
<h3>Caso 2 — Prisma reto ou oblíquo</h3>
<div class="ex"><b>Reto</b>: as arestas laterais fazem <b>90°</b> com a base (em pé).<br><b>Oblíquo</b>: as arestas laterais são <b>inclinadas</b> (como uma pilha de cartas empurrada).${g9Solido(4,'prisma',0,'')}${g9Solido(4,'prisma',34,'')}</div>
<p>Se o prisma é reto <b>e</b> a base é um polígono regular, ele é um <b>prisma regular</b>. O cubo e a caixa de sapato são prismas de base quadrangular.</p>
<h3>Caso 3 — Classificar pirâmides</h3>
<ul><li><b>Pela base</b>: triangular, quadrangular, pentagonal, hexagonal…</li><li><b>Reta</b>: o vértice fica exatamente acima do centro da base.</li><li><b>Oblíqua</b>: o vértice fica “torto”, fora do centro.</li><li><b>Regular</b>: reta e com base regular. As faces laterais são triângulos isósceles iguais.</li><li><b>Tetraedro regular</b>: 4 faces, todas triângulos equiláteros.</li></ul>
<h3>Caso 4 — Descobrir a base</h3>
<div class="ex">Um prisma tem 21 arestas: 21 ÷ 3 = 7 → base <b>heptagonal</b>.<br>Uma pirâmide tem 6 vértices: 6 − 1 = 5 → base <b>pentagonal</b>.</div>
<h3>Erros comuns</h3><ul><li>Esquecer as duas bases ao contar as faces do prisma.</li><li>Achar que a base é sempre a face “de baixo”. Um prisma pode estar deitado: as bases são as duas faces iguais e paralelas que dão nome a ele.</li><li>Confundir altura com aresta lateral quando o sólido é oblíquo.</li></ul>`;

TEORIA['c28-unidades-volume']=`${g9Cap(28,2,6)}
<h3>O que é volume</h3>
<p>Volume é o <b>espaço</b> que um sólido ocupa. 1 cm³ é um cubinho com 1 cm de aresta. <b>Capacidade</b> é quanto cabe dentro, medida em litros.</p>
<h3>A escada do volume: cada degrau vale 1.000</h3>
<table class="t"><tr><th>m³</th><th>dm³</th><th>cm³</th><th>mm³</th></tr><tr><td>1</td><td>1.000</td><td>1.000.000</td><td>1.000.000.000</td></tr></table>
<p>Por que 1.000? Um cubo de 1 dm de aresta tem 10 cm em cada direção: 10 × 10 × 10 = <b>1.000 cm³</b>.</p>
<ul><li>Unidade <b>maior → menor</b> (descer): <b>× 1.000</b> por degrau.</li><li>Unidade <b>menor → maior</b> (subir): <b>÷ 1.000</b> por degrau.</li></ul>
<h3>As três pontes para os litros</h3>
<table class="t"><tr><td><b>1 m³ = 1.000 L</b></td><td>caixa-d’água</td></tr><tr><td><b>1 dm³ = 1 L</b></td><td>caixa de leite</td></tr><tr><td><b>1 cm³ = 1 mL</b></td><td>seringa</td></tr></table>
<h3>Caso 1 — Um degrau</h3>
<div class="ex">2,5 m³ → dm³: 2,5 × 1.000 = <b>2.500 dm³</b>.<br>800 mm³ → cm³: 800 ÷ 1.000 = <b>0,8 cm³</b>.</div>
<h3>Caso 2 — Dois degraus</h3>
<div class="ex">0,04 m³ → cm³: são dois degraus, × 1.000.000 → <b>40.000 cm³</b>.</div>
<h3>Caso 3 — Volume para litros</h3>
<div class="ex">3 m³ = 3 × 1.000 = <b>3.000 L</b>.<br>1.500 cm³ = 1.500 mL = 1.500 ÷ 1.000 = <b>1,5 L</b>.</div>
<h3>Caso 4 — Litros para volume</h3>
<div class="ex">500 L = 500 ÷ 1.000 = <b>0,5 m³</b>.<br>2 L = 2 dm³ = <b>2.000 cm³</b>.</div>
<h3>Caso 5 — Aquário</h3>
<div class="ex">50 cm × 30 cm × 40 cm = 60.000 cm³ = 60.000 ÷ 1.000 = <b>60 L</b>.<br>Atalho: em dm fica 5 × 3 × 4 = 60 dm³ = 60 L.</div>
<h3>Caso 6 — Problemas</h3>
<div class="ex">Uma caixa-d’água de 2 m³ e um gasto de 400 L por dia:<br>2 m³ = 2.000 L → 2.000 ÷ 400 = <b>5 dias</b>.</div>
<h3>Erros comuns</h3><ul><li>Usar 10 ou 100 em vez de 1.000. Comprimento: 10 por degrau. Área: 100. <b>Volume: 1.000</b>.</li><li>Achar que 1 m³ é 1 litro. É uma caixa de 1 m por 1 m por 1 m: cabem <b>mil</b> litros.</li></ul>`;

TEORIA['c28-volume-prismas']=`${g9Cap(28,3,6)}
<h3>A regra que serve para todos</h3>
<p class="big"><b>V = A<sub>b</sub> × h</b></p>
<p>Área da base vezes altura. Imagine a base como uma folha de papel: empilhando folhas até a altura h, você preenche o prisma. Vale também para o prisma oblíquo.</p>
<h3>Caso 1 — Cubo</h3>
<p>As três medidas são iguais: <b>V = a³</b>.</p>
<div class="ex">${g9Caixa(5,5,5,'4 cm','4 cm','4 cm')}V = 4 × 4 × 4 = <b>64 cm³</b>.</div>
<h3>Caso 2 — Paralelepípedo (caixa)</h3>
<p><b>V = c × l × h</b>: comprimento × largura × altura.</p>
<div class="ex">${g9Caixa(8,3,5,'8 cm','3 cm','5 cm')}V = 8 × 3 × 5 = 24 × 5 = <b>120 cm³</b>.</div>
<h3>Caso 3 — Prisma triangular</h3>
<div class="ex">${g9PrismaTri('6 cm','4 cm','10 cm')}<ol><li>Área da base (triângulo): 6 × 4 ÷ 2 = 12 cm².</li><li>Altura do prisma (distância entre os dois triângulos): 10 cm.</li><li>V = 12 × 10 = <b>120 cm³</b>.</li></ol></div>
<p class="tip">Cuidado: aqui existem <b>duas alturas</b>. A do triângulo (4 cm) serve para achar a área da base. A do prisma (10 cm) entra no final.</p>
<h3>Caso 4 — Prisma hexagonal regular</h3>
<div class="ex">Aresta da base 2 cm e altura 10 cm (√3 = 1,7).<br>Área da base = 6 × {L²√3/4} = 6 × 4 × 1,7 ÷ 4 = 10,2 cm².<br>V = 10,2 × 10 = <b>102 cm³</b>.</div>
<h3>Caso 5 — Achar uma medida que falta</h3>
<div class="ex"><b>Altura:</b> V = 240 cm³ e base 8 × 6 = 48 cm² → h = 240 ÷ 48 = <b>5 cm</b>.<br><b>Aresta do cubo:</b> V = 125 cm³ → a = ∛125 = <b>5 cm</b>, porque 5 × 5 × 5 = 125.</div>
<h3>Caso 6 — Nível da água</h3>
<div class="ex">Aquário com base de 40 cm × 20 cm. Uma pedra faz a água subir 3 cm.<br>Volume da pedra = 40 × 20 × 3 = <b>2.400 cm³</b>.</div>
<h3>Erros comuns</h3><ul><li>Esquecer o ÷ 2 na área da base triangular.</li><li>Multiplicar medidas em unidades diferentes (cm com m). Converta antes.</li><li>No cubo, dividir o volume por 3 para achar a aresta. O certo é a <b>raiz cúbica</b>.</li></ul>`;

TEORIA['c28-apotema']=`${g9Cap(28,4,6,'ajuda a achar a área da base de prismas e pirâmides')}
<h3>O que é o apótema</h3>
<p>Num polígono <b>regular</b> (lados e ângulos iguais), o <b>apótema</b> é o segmento que vai do <b>centro até o meio de um lado</b>, formando 90°. O <b>raio</b> vai do centro até um <b>vértice</b>.</p>
${g9Reg(6,'lado','a','r')}<p class="small muted" style="text-align:center">Laranja: apótema · Verde: raio</p>
<h3>A área de qualquer polígono regular</h3>
<p>Ligando o centro aos vértices, o polígono vira n triângulos iguais. Cada um tem base = lado e altura = apótema. Somando todos:</p>
<p class="big"><b>A = {perímetro × apótema/2}</b></p>
<p>Metade do perímetro se chama <b>semiperímetro (p)</b>. Por isso muitos livros escrevem <b>A = p × a</b>.</p>
<h3>Caso 1 — Usar a fórmula</h3>
<div class="ex">Pentágono regular de lado 10 cm e apótema 6,9 cm:<br>perímetro = 5 × 10 = 50 cm → A = 50 × 6,9 ÷ 2 = <b>172,5 cm²</b>.</div>
<h3>Caso 2 — Quadrado</h3>
<div class="ex">O centro fica no meio: <b>a = {L/2}</b>, em que L é o lado. Lado 8 → apótema <b>4 cm</b>.</div>
<h3>Caso 3 — Triângulo equilátero</h3>
<div class="ex">Altura = {L√3/2} e área = {L²√3/4}. O apótema é <b>um terço da altura</b>: a = {L√3/6}.<br>Lado 12: altura = 6√3, área = 36√3 cm² e apótema = <b>2√3 cm</b>.</div>
<h3>Caso 4 — Hexágono regular (o que mais cai)</h3>
<p>Ele é formado por <b>6 triângulos equiláteros</b>. Por isso o <b>raio é igual ao lado</b>, e o apótema é a altura de um desses triângulos.</p>
<div class="ex">${g9Reg(6,'4 cm','a','',1)}Lado 4 cm:<br>apótema = {4√3/2} = <b>2√3 cm</b> (≈ 3,46 cm).<br>Área = 6 × {4²√3/4} = 6 × 4√3 = <b>24√3 cm²</b> (≈ 41,5 cm²).</div>
<h3>De onde vem o √3?</h3>
<p>De Pitágoras. No triângulo equilátero de lado 4, a altura divide a base em 2 e 2: h² = 4² − 2² = 12 → h = √12 = 2√3.</p>
<h3>Caso 5 — Ângulo no centro</h3>
<div class="ex">A volta toda tem 360°. No octógono: 360° ÷ 8 = <b>45°</b> para cada triângulo.</div>
<h3>Erros comuns</h3><ul><li>Trocar apótema por raio. O apótema é sempre <b>menor</b>.</li><li>Esquecer o ÷ 2 na fórmula com o perímetro.</li><li>Usar “lado = raio” em outros polígonos. Isso só vale no <b>hexágono</b> regular.</li></ul>`;

TEORIA['c28-cilindro-cone-piramide']=`${g9Cap(28,5,6)}
<h3>O resumo</h3>
<table class="t"><tr><td><b>Cilindro</b> (duas bases)</td><td>V = πr² × h</td></tr><tr><td><b>Cone</b> (termina em ponta)</td><td>V = {πr² × h/3}</td></tr><tr><td><b>Pirâmide</b> (termina em ponta)</td><td>V = {área da base × altura/3}</td></tr></table>
<p class="tip">Terminou em <b>ponta</b>? Divida por <b>3</b>. Com a mesma base e a mesma altura, 3 cones cheios de água enchem 1 cilindro, e 3 pirâmides enchem 1 prisma.</p>
<h3>Caso 1 — Cilindro</h3>
<div class="ex">${g9Cil(5,12,'5 cm','12 cm')}V = 3,14 × 5² × 12 = 3,14 × 25 × 12 = 3,14 × 300 = <b>942 cm³</b>.</div>
<h3>Caso 2 — Deram o diâmetro</h3>
<div class="ex">Diâmetro 8 cm → raio = 8 ÷ 2 = <b>4 cm</b>. Altura 10 cm: V = π × 16 × 10 = <b>160π cm³</b>.<br>“Em função de π” é deixar a letra π, sem trocar por 3,14.</div>
<h3>Caso 3 — Cone</h3>
<div class="ex">${g9Cone(3,10,'3 cm','10 cm')}V = 3,14 × 3² × 10 ÷ 3 = 3,14 × 90 ÷ 3 = 3,14 × 30 = <b>94,2 cm³</b>.</div>
<h3>Caso 4 — Cone com a geratriz</h3>
<p>A <b>geratriz (g)</b> é a lateral inclinada. Ela <b>não</b> é a altura! Altura, raio e geratriz formam um triângulo retângulo: <b>g² = r² + h²</b>.</p>
<div class="ex">${g9Cone(3,4,'3 cm','h','5 cm')}5² = 3² + h² → h² = 25 − 9 = 16 → h = 4 cm.<br>V = π × 9 × 4 ÷ 3 = <b>12π cm³</b>.</div>
<h3>Caso 5 — Pirâmide</h3>
<div class="ex">${g9Pir('6 cm','10 cm')}Área da base: 6 × 6 = 36 cm².<br>V = 36 × 10 ÷ 3 = 360 ÷ 3 = <b>120 cm³</b>.</div>
<p>Se a base for triângulo, retângulo ou hexágono, só muda a conta da área da base. O “× altura ÷ 3” continua igual.</p>
<h3>Caso 6 — Pirâmide com o apótema dela</h3>
<div class="ex">${g9Pir('6 cm','h','5 cm')}O <b>apótema da pirâmide</b> (verde) é a altura da face lateral. O triângulo laranja é retângulo, com catetos h e metade do lado (3 cm):<br>h² = 5² − 3² = 16 → h = 4 cm. V = 36 × 4 ÷ 3 = <b>48 cm³</b>.</div>
<h3>Caso 7 — Achar a altura</h3>
<div class="ex">Pirâmide com V = 80 cm³ e área da base 24 cm²:<br>80 = 24 × h ÷ 3 → 240 = 24 × h → <b>h = 10 cm</b>.</div>
<h3>Caso 8 — Sólido composto</h3>
<div class="ex">Silo = cilindro + cone em cima, os dois com raio 3 m. Cilindro com altura 5 m e cone com altura 2 m:<br>45π + 6π = <b>51π m³</b>.</div>
<h3>Erros comuns</h3><ul><li>Esquecer o ÷ 3 no cone e na pirâmide.</li><li>Usar o diâmetro no lugar do raio: o volume sai <b>4 vezes</b> maior.</li><li>Fazer r × 2 em vez de r². 5² é 25, não 10.</li><li>Usar a geratriz como altura.</li></ul>`;

TEORIA['c28-semelhanca-solidos']=`${g9Cap(28,6,6)}
<h3>O que são sólidos semelhantes</h3>
<p>Têm a <b>mesma forma</b> e tamanhos diferentes: um é a ampliação do outro. Todas as medidas de comprimento (aresta, raio, altura) crescem pela <b>mesma razão k</b>.</p>
${g9Semelhantes('cubo',2,'2 cm','4 cm')}
<h3>A regra de ouro</h3>
<table class="t"><tr><th>O que compara</th><th>Razão</th><th>Se k = 2</th></tr><tr><td>Comprimentos</td><td><b>k</b></td><td>2 vezes</td></tr><tr><td>Áreas</td><td><b>k²</b></td><td>4 vezes</td></tr><tr><td>Volumes</td><td><b>k³</b></td><td>8 vezes</td></tr></table>
<p>Veja nos cubos: 2³ = 8 cm³ e 4³ = 64 cm³. A aresta dobrou e o volume ficou 64 ÷ 8 = <b>8 vezes</b> maior.</p>
<h3>Caso 1 — São semelhantes?</h3>
<div class="ex">Caixas 2 × 3 × 5 e 4 × 6 × 10: 4 ÷ 2 = 2, 6 ÷ 3 = 2, 10 ÷ 5 = 2 → <b>sim</b>, k = 2.<br>Caixas 2 × 3 × 5 e 4 × 6 × 9: 9 ÷ 5 = 1,8 → <b>não</b>.<br>Dois cubos são sempre semelhantes. Dois cilindros, nem sempre.</div>
<h3>Caso 2 — Achar uma medida</h3>
<div class="ex">Cones semelhantes, raios 3 cm e 6 cm. O menor tem altura 5 cm.<br>k = 6 ÷ 3 = 2 → altura do maior = 5 × 2 = <b>10 cm</b>.</div>
<h3>Caso 3 — Achar um volume</h3>
<div class="ex">k = 3 e o volume do menor é 10 cm³ → maior = 10 × 3³ = 10 × 27 = <b>270 cm³</b>.<br>Do maior para o menor, <b>divida</b> por k³.</div>
<h3>Caso 4 — Dos volumes para a razão</h3>
<div class="ex">Volumes 27 cm³ e 64 cm³ → razão das medidas = {∛27/∛64} = <b>{3/4}</b>.</div>
<h3>Caso 5 — Cone ou pirâmide cortados</h3>
<p>Um corte <b>paralelo à base</b> cria em cima um sólido menor, semelhante ao inteiro. O que sobra embaixo se chama <b>tronco</b>.</p>
<div class="ex">${g9ConeCorte(.5,'5 cm','10 cm')}Cone de altura 10 cm e volume 80 cm³, cortado a 5 cm do vértice:<br>razão = {5/10} = {1/2} → volumes na razão {1/8}.<br>Cone de cima: 80 ÷ 8 = <b>10 cm³</b>. Tronco: 80 − 10 = <b>70 cm³</b>.</div>
<p class="tip">Um copo em forma de cone cheio até a <b>metade da altura</b> tem só <b>{1/8}</b> do volume. Surpreende, mas é o k³.</p>
<h3>Caso 6 — Miniaturas e maquetes</h3>
<div class="ex">Miniatura 1 : 10 de uma garrafa de 2.000 mL: 2.000 ÷ 10³ = 2.000 ÷ 1.000 = <b>2 mL</b>.</div>
<h3>Erros comuns</h3><ul><li>Dobrar a aresta e achar que o volume dobra. Ele fica <b>8 vezes</b> maior.</li><li>Fazer k × 3 em vez de k³.</li><li>Usar k³ para área. Área é k².</li></ul>`;
