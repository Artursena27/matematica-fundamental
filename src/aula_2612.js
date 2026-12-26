/* ===== PLANO DE AULA: aula individual de 26/12/2026 (9º ano, capítulos 27 e 28, 3 horas) =====
   Só conteúdo. As telas são desenhadas em src/aulas.js.
   Exercício: {id, n (1 essencial, 2 treino, 3 desafio), q, c:[campos], dica, s:[passo a passo], f:figura da resolução, tp:assunto do app}
   Campo: {l:rótulo, v:valor, u:unidade, e:{valor errado: explicação}} ou {l, par:[x,y]} para coordenadas. */
var AULAS=AULAS||[];
(function(){
var LA=G9_LA,VD=G9_VD,AZ=G9_AZ,q2=sup(2),q3=sup(3);
var B=function(s){return '<b>'+s+'</b>';};
/* figuras que se repetem */
var fDist=function(k){ /* k = quantas medidas já apareceram */
  var S=[{a:[2,1],b:[6,4],c:AZ,w:3,t:k>2?'5':'',dx:-9,dy:-9}];
  if(k>0)S.push({a:[2,1],b:[6,1],c:LA,t:'4',dy:14});
  if(k>1)S.push({a:[6,1],b:[6,4],c:VD,t:'3',dx:13});
  return g9Plano({S:S,P:[{p:[2,1],t:'A'},{p:[6,4],t:'B'}],lim:[0,7,0,5],m:330,r:'Pontos A(2, 1) e B(6, 4) no plano cartesiano'});
};
var fMed=function(k){return g9Plano({S:[{a:[2,1],b:[6,4],c:AZ,w:3}].concat(k?[{a:[4,0],b:[4,2.5],c:LA,d:1,w:1.8},{a:[0,2.5],b:[4,2.5],c:LA,d:1,w:1.8}]:[]),P:[{p:[2,1],t:'A'},{p:[6,4],t:'B'}].concat(k?[{p:[4,2.5],t:'M',c:VD}]:[]),lim:[0,7,0,5],m:330,r:'Ponto médio M do segmento AB'});};
var TR=[[1,1],[11,1],[8,5],[1,5]];
var fTrap=function(o){o=o||{};var S=[];
  if(o.m){S.push({a:[1,1],b:[11,1],c:LA,w:3,t:'10',dy:14});S.push({a:[8,5],b:[1,5],c:VD,w:3,t:'7',dy:-10});S.push({a:[1,5],b:[1,1],c:AZ,w:3,t:'4',dx:11});}
  if(o.i)S.push({a:[11,1],b:[8,5],c:AZ,w:3,t:'5',dx:12,dy:-4});
  if(o.d){S.push({a:[8,1],b:[8,5],c:LA,d:1,w:2.2});return g9Plano({G:[[1,1],[8,1],[8,5],[1,5]],G2:[[8,1],[11,1],[8,5]],S:S,P:g9Let(TR),m:330,r:'Trapézio dividido em retângulo e triângulo'});}
  return g9Plano({G:TR,S:S,P:g9Let(TR),m:330,r:'Trapézio ABCD no plano cartesiano'});};
/* figuras pequenas dos cartões de fórmula */
var mini=function(c){return '<svg viewBox="0 0 120 84" width="120" height="84" aria-hidden="true"><g font-size="13" font-weight="700" fill="currentColor">'+c+'</g></svg>';};
var P=function(pts){return g9Pol(pts,{c:AZ,fo:.16});},T=function(x,y,t,c){return g9T(x,y,t,{c:c||LA});},Lx=function(a,b,c){return g9L(a,b,{c:c||LA,d:1,w:1.8});};
var fig={
  quad:mini(P([[36,14],[84,14],[84,62],[36,62]])+T(60,78,'l')+T(94,42,'l')),
  ret:mini(P([[20,18],[100,18],[100,60],[20,60]])+T(60,77,'b')+T(110,43,'h')),
  tri:mini(P([[18,62],[102,62],[66,12]])+Lx([66,12],[66,62])+T(60,78,'b')+T(74,46,'h')),
  trap:mini(P([[16,62],[104,62],[82,20],[36,20]])+Lx([36,20],[36,62])+T(60,78,'B')+T(59,14,'b')+T(45,46,'h')),
  los:mini(P([[60,6],[106,42],[60,78],[14,42]])+Lx([14,42],[106,42])+Lx([60,6],[60,78])+T(82,37,'D')+T(68,66,'d')),
  circ:mini('<circle cx="60" cy="42" r="34" fill="'+AZ+'" fill-opacity=".16" stroke="'+AZ+'" stroke-width="2.5"/>'+g9L([60,42],[94,42],{c:LA})+'<circle cx="60" cy="42" r="2.8" fill="'+LA+'"/>'+T(76,37,'r'))
};
var sol={
  cubo:mini(g9CaixaC(40,40,40,'','','',20,74)+T(12,56,'a')),
  par:mini(g9CaixaC(56,34,30,'','','',16,68)+T(44,82,'c')+T(90,70,'l')+T(10,56,'h')),
  pri:mini(g9Pol([[34,66],[62,78],[88,62]],{f:LA,fo:.4})+g9Pol([[34,20],[62,32],[88,16]],{fo:.25})+g9Pol([[34,20],[62,32],[62,78],[34,66]],{fo:.14})+g9Pol([[62,32],[88,16],[88,62],[62,78]],{fo:.14})+g9L([34,66],[88,62],{d:1,w:1.4,op:.6})+[[[34,20],[62,32]],[[62,32],[88,16]],[[88,16],[34,20]],[[34,20],[34,66]],[[62,32],[62,78]],[[88,16],[88,62]],[[34,66],[62,78]],[[62,78],[88,62]]].map(function(e){return g9L(e[0],e[1],{c:AZ,w:2.4});}).join('')+T(99,43,'h')+T(28,80,'A')+'<text x="33" y="83" font-size="9" fill="'+LA+'">b</text>'),
  cil:mini(g9CilC(30,46,'','',56,66)+g9L([56,20],[86,20],{c:LA})+T(71,16,'r')+T(98,48,'h')),
  pir:mini(g9PirC(20,76,54,58,'','')+Lx([58.3,10.4],[58.3,68.4])+T(66,54,'h')),
  cone:mini(g9ConeC(32,60,'','','',58,68)+Lx([58,8],[58,68])+g9L([58,68],[90,68],{c:VD})+T(66,46,'h')+T(98,66,'r',VD))
};
var fD='d = '+raiz('(x<sub>2</sub> − x<sub>1</sub>)'+q2+' + (y<sub>2</sub> − y<sub>1</sub>)'+q2);
var fM='M = ( '+F('x<sub>1</sub> + x<sub>2</sub>','2')+' ; '+F('y<sub>1</sub> + y<sub>2</sub>','2')+' )';

/* formulário que abre no botão "Fórmulas" (some no quiz e no minissimulado) */
var FORM={
  b1:{t:'Plano cartesiano',l:[['Distância entre dois pontos',fD],['Ponto médio',fM]]},
  b2:{t:'Área',l:[['Quadrado','l'+q2],['Retângulo','b · h'],['Triângulo',F('b · h','2')],['Trapézio',F('(B + b) · h','2')],['Losango',F('D · d','2')],['Círculo','π · r'+q2],['Perímetro','soma de todos os lados']]},
  b3:{t:'Volume',l:[['Cubo','a'+q3],['Paralelepípedo','c · l · h'],['Prisma','A<sub>b</sub> · h'],['Base hexagonal regular','A<sub>b</sub> = '+F('3 · l'+q2+' · √3','2')],['Cilindro','π · r'+q2+' · h'],['Pirâmide',F('A<sub>b</sub> · h','3')],['Cone',F('π · r'+q2+' · h','3')]],x:'1 m³ = 1.000 L &nbsp;·&nbsp; 1 dm³ = 1 L &nbsp;·&nbsp; 1 cm³ = 1 mL'}
};

AULAS.push({
id:'2026-12-26',tipo:'Aula individual',data:'2026-12-26',titulo:'Revisão para a prova final',ano:'9º ano',conteudo:'Capítulos 27 e 28 · páginas 385 a 409',
alunos:['2981db03-7c38-4503-8523-4e59434ec30c'], // quem vê esta aula no próprio perfil (código no endereço da ficha do aluno). Nunca escreva o nome aqui: este arquivo é público
levar:['Livro do aluno','Caderno, lápis e borracha','Régua'],
formulas:FORM,
blocos:[
/* ------------------------------------------------ 0. NIVELAMENTO */
{id:'niv',nome:'Quiz de nivelamento',min:10,resumo:'8 perguntas rápidas para saber o que recuperar antes de avançar',semFormula:1,telas:[
 {id:'niv1',tipo:'nivel',modo:'Quiz',min:10,t:'O que você já lembra?',
  prof:'Sem fórmulas e sem calculadora. Não corrija durante o quiz: no final aparece o que ele errou, o motivo provável e uma pergunta parecida para recuperar na hora.',
  qs:[
   {id:'n1',tema:'Potência ao quadrado',uso:'distância e área',q:'Quanto é 5'+q2+'?',a:'25',o:[['10','Multiplicou a base pelo expoente (5 × 2).'],['7','Somou a base com o expoente.'],['52','Leu o expoente como se fosse mais um algarismo.']],
    rev:'O expoente diz quantas vezes a base se repete na multiplicação: 5'+q2+' = 5 × 5 = 25.',r:{q:'Agora você: quanto é 7'+q2+'?',c:[{l:'7'+q2,v:49,e:{14:'14 é 7 × 2. Faça 7 × 7.'}}],s:['7'+q2+' = 7 × 7.','7 × 7 = '+B('49')+'.']}},
   {id:'n2',tema:'Potência ao cubo',uso:'volume do cubo',q:'Quanto é 3'+q3+'?',a:'27',o:[['9','Multiplicou 3 × 3 só uma vez, ou a base pelo expoente.'],['6','Somou a base com o expoente.'],['81','Multiplicou uma vez a mais (isso é 3⁴).']],
    rev:'Expoente 3 são três fatores: 3'+q3+' = 3 × 3 × 3 = 9 × 3 = 27.',r:{q:'Agora você: quanto é 4'+q3+'?',c:[{l:'4'+q3,v:64,e:{12:'12 é 4 × 3. Faça 4 × 4 × 4.',16:'16 é 4 × 4. Falta multiplicar por 4 mais uma vez.'}}],s:['4'+q3+' = 4 × 4 × 4.','4 × 4 = 16.','16 × 4 = '+B('64')+'.']}},
   {id:'n3',tema:'Raiz quadrada',uso:'distância entre pontos',q:'Quanto é √144?',a:'12',o:[['72','Dividiu por 2. Raiz quadrada não é metade.'],['14','Chegou perto, mas 14 × 14 = 196.'],['36','Dividiu por 4.']],
    rev:'Procure o número que, multiplicado por ele mesmo, dá 144: 12 × 12 = 144.',r:{q:'Agora você: quanto é √169?',c:[{l:'√169',v:13}],s:['Procure um número que vezes ele mesmo dê 169.','12 × 12 = 144 (ainda falta).','13 × 13 = 169. Então √169 = '+B('13')+'.']}},
   {id:'n4',tema:'Subtração com número negativo',uso:'distância com coordenadas negativas',q:'Quanto é 4 − (−3)?',a:'7',o:[['1','Fez 4 − 3 e esqueceu o segundo sinal.'],['−7','Acertou o número e trocou o sinal.'],['−1','Trocou os sinais no meio da conta.']],
    rev:'Menos com menos vira mais: 4 − (−3) = 4 + 3 = 7.',r:{q:'Agora você: quanto é 2 − (−8)?',c:[{l:'2 − (−8)',v:10,e:{'-6':'Menos com menos vira mais: 2 + 8.'}}],s:['Os dois sinais de menos juntos viram mais.','2 + 8 = '+B('10')+'.']}},
   {id:'n5',tema:'Área do quadrado',uso:'área da base de prismas e pirâmides',q:'Qual é a área de um quadrado de lado 6 cm?',a:'36 cm²',o:[['24 cm²','Calculou o perímetro (6 + 6 + 6 + 6).'],['12 cm²','Somou só dois lados.'],['216 cm²','Calculou 6³, que é o volume do cubo.']],
    rev:'Área do quadrado é lado vezes lado: 6 × 6 = 36 cm².',r:{q:'Agora você: qual é a área de um quadrado de lado 9 cm?',c:[{l:'Área',v:81,u:'cm²',e:{36:'36 é o perímetro. Para a área, faça 9 × 9.',18:'Faça lado vezes lado: 9 × 9.'}}],s:['Área do quadrado = lado × lado.','9 × 9 = '+B('81 cm²')+'.']}},
   {id:'n6',tema:'Área do triângulo',uso:'prismas de base triangular',q:'Qual é a área de um triângulo de base 8 cm e altura 5 cm?',a:'20 cm²',o:[['40 cm²','Esqueceu de dividir por 2.'],['13 cm²','Somou a base com a altura.'],['26 cm²','Calculou o perímetro de um retângulo 8 por 5.']],
    rev:'O triângulo é metade do retângulo de mesma base e altura: 8 × 5 ÷ 2 = 20 cm².',r:{q:'Agora você: qual é a área de um triângulo de base 10 cm e altura 6 cm?',c:[{l:'Área',v:30,u:'cm²',e:{60:'Faltou dividir por 2.'}}],s:['Área do triângulo = base × altura ÷ 2.','10 × 6 = 60.','60 ÷ 2 = '+B('30 cm²')+'.']}},
   {id:'n7',tema:'Metro cúbico e litro',uso:'problemas de piscina e caixa d’água',q:'Quantos litros existem em 1 m³?',a:'1.000 L',o:[['100 L','Pensou no metro, que tem 100 cm.'],['10 L','Pensou em uma casa decimal só.'],['1 L','1 litro é 1 dm³, não 1 m³.']],
    rev:'Em 1 m³ cabem 1.000 caixinhas de 1 dm³, e cada uma tem 1 litro. Então 1 m³ = 1.000 L.',r:{q:'Agora você: quantos litros existem em 3 m³?',c:[{l:'Capacidade',v:3000,u:'L',e:{300:'Cada m³ tem 1.000 L, não 100 L.'}}],s:['1 m³ = 1.000 L.','3 × 1.000 = '+B('3.000 L')+'.']}},
   {id:'n8',tema:'Raio e diâmetro',uso:'cilindros e cones',q:'Qual é o raio de um círculo de diâmetro 12 cm?',a:'6 cm',o:[['24 cm','Dobrou em vez de dividir por 2.'],['12 cm','Confundiu raio com diâmetro.'],['3 cm','Dividiu por 4.']],
    rev:'O diâmetro atravessa o círculo inteiro. O raio vai do centro até a borda, metade disso: 12 ÷ 2 = 6 cm.',r:{q:'Agora você: qual é o raio de um círculo de diâmetro 18 cm?',c:[{l:'Raio',v:9,u:'cm',e:{36:'O raio é metade do diâmetro, não o dobro.'}}],s:['O raio é metade do diâmetro.','18 ÷ 2 = '+B('9 cm')+'.']}}
  ]}
]},
/* ------------------------------------------------ 1. PLANO CARTESIANO */
{id:'b1',nome:'Plano cartesiano',min:40,pag:'páginas 385 a 391',resumo:'Quadrantes, distância entre dois pontos e ponto médio',telas:[
 {id:'b1v',tipo:'video',modo:'Vídeo',min:0,dur:'8:05',yt:'1aD9n5D30pE',t:'Plano cartesiano, distância e ponto médio',
  prof:'Eixos, quadrantes, distância e ponto médio. Pause antes de cada resposta e pergunte o que vem depois. Os 8 minutos não estão somados no tempo do bloco: se passar o vídeo inteiro, pule as explicações que ele já entendeu.'},
 {id:'b1a',tipo:'mostra',modo:'Explicação',min:4,t:'Como ler o plano cartesiano',
  prof:'Toque em cada nome e peça que ele explique com as palavras dele antes de ler o texto.',
  itens:[
   {t:'Eixos',f:g9Plano({S:[{a:[-5,0],b:[5,0],c:LA,w:4},{a:[0,-4],b:[0,4],c:VD,w:4}],lim:[-4,4,-3,3],m:330}),d:'O eixo '+B('x')+' (laranja) é deitado. O eixo '+B('y')+' (verde) é em pé.'},
   {t:'Origem',f:g9Plano({P:[{p:[0,0],t:'O'}],lim:[-4,4,-3,3],m:330}),d:'É o cruzamento dos eixos, o ponto (0, 0). Toda contagem começa aqui.'},
   {t:'Par ordenado',f:g9Plano({S:[{a:[0,0],b:[3,0],c:LA,w:3.5},{a:[3,0],b:[3,2],c:VD,w:3.5}],P:[{p:[3,2],t:'P'}],lim:[-4,4,-3,3],m:330}),d:'P(3, 2): primeiro o x, chamado '+B('abscissa')+', ande 3 para a direita. Depois o y, chamado '+B('ordenada')+', suba 2.'},
   {t:'Sinais',f:g9Plano({S:[{a:[0,0],b:[-3,0],c:LA,w:3.5},{a:[-3,0],b:[-3,-2],c:VD,w:3.5}],P:[{p:[-3,-2],t:'P'}],lim:[-4,4,-3,3],m:330}),d:'P(−3, −2): x negativo vai para a '+B('esquerda')+', y negativo vai para '+B('baixo')+'.'},
   {t:'Quadrantes',f:g9Plano({q:1,lim:[-4,4,-3,3],m:330}),d:'São quatro regiões. A contagem começa em cima, à direita, e segue no sentido contrário ao do relógio.'},
   {t:'Segmentos',f:g9Plano({S:[{a:[-3,2],b:[1,2],c:LA,w:3.5},{a:[-3,-3],b:[-3,0.5],c:VD,w:3.5},{a:[1,-2],b:[4,2],c:AZ,w:3.5}],lim:[-4,4,-3,3],m:330}),d:B('Horizontal')+' (laranja) e '+B('vertical')+' (verde): dá para contar os quadradinhos. '+B('Inclinado')+' (azul): precisa de uma conta, e ela vem já, já.'}
  ]},
 {id:'b1b',tipo:'marcar',modo:'Juntos',min:5,t:'Marque os pontos no plano',
  prof:'Deixe ele tocar no plano sem ajuda. Se ele trocar x por y, o app mostra o ponto que ele marcou.',
  pts:[{l:'A',p:[3,4],q:1},{l:'B',p:[-3,4],q:2},{l:'C',p:[-3,-4],q:3},{l:'D',p:[3,-4],q:4}],
  fig:{q:'Que figura os quatro pontos formam?',o:['Retângulo','Quadrado','Losango'],a:'Retângulo',d:'De A até B são 6 unidades e de B até C são 8. Lados diferentes e cantos retos: é um '+B('retângulo')+' de 6 por 8.'}},
 {id:'b1c',tipo:'guiado',modo:'Juntos',min:8,t:'Distância entre dois pontos',q:'Qual é a distância entre A(2, 1) e B(6, 4)?',f:fDist(0),
  prof:'Faça a pergunta, espere a resposta dele e só então toque em Mostrar. O mais importante é ele perceber que os dois métodos são a mesma conta.',
  partes:[
   {t:'Método 1: Teorema de Pitágoras',passos:[
    {p:'Quanto andamos na horizontal, de A até B?',r:'6 − 2 = '+B('4'),f:fDist(1)},
    {p:'E na vertical?',r:'4 − 1 = '+B('3'),f:fDist(2)},
    {p:'Que triângulo apareceu? Quem é o segmento AB nele?',r:'Um triângulo retângulo. AB é a '+B('hipotenusa')+', o lado maior.'},
    {p:'Como fica o Teorema de Pitágoras?',r:'h'+q2+' = 4'+q2+' + 3'+q2+' = 16 + 9 = 25'},
    {p:'Quanto mede AB?',r:'h = √25 = '+B('5'),f:fDist(3)}]},
   {t:'Método 2: fórmula da distância',passos:[
    {p:'Qual é a fórmula?',r:fD},
    {p:'Troque as letras pelos números.',r:'d = '+raiz('(6 − 2)'+q2+' + (4 − 1)'+q2)},
    {p:'Termine a conta.',r:'d = '+raiz('16 + 9')+' = √25 = '+B('5')},
    {p:'O que os dois métodos têm em comum?',r:'São a mesma conta. A diferença dos x é um cateto, a diferença dos y é o outro, e a fórmula já traz o Pitágoras pronto.'}]}],
  fim:B('Para guardar:')+' distância é subtrair, elevar ao quadrado, somar e tirar a raiz.'},
 {id:'b1d',tipo:'guiado',modo:'Juntos',min:5,t:'Ponto médio',q:'Qual é o ponto que fica bem no meio de A(2, 1) e B(6, 4)?',f:fMed(0),
  prof:'Pergunte: qual número fica no meio de 2 e 6? E no meio de 1 e 4? Ele costuma responder antes de ver a fórmula.',
  partes:[{t:'',passos:[
    {p:'Qual número fica no meio dos x, 2 e 6?',r:F('2 + 6','2')+' = '+F('8','2')+' = '+B('4')},
    {p:'E no meio dos y, 1 e 4?',r:F('1 + 4','2')+' = '+F('5','2')+' = '+B('2,5')},
    {p:'Escreva o ponto médio.',r:'M = '+B('(4; 2,5)')+'. Como há número com vírgula, separamos as coordenadas com ponto e vírgula.',f:fMed(1)},
    {p:'Como fica a fórmula?',r:fM}]}],
  fim:B('Para guardar:')+' ponto médio é somar e dividir por dois. Na distância a gente subtrai, no ponto médio a gente soma.'},
 {id:'b1e',tipo:'lab',modo:'Juntos',min:4,t:'Mude os pontos e calcule',
  prof:'Peça a conta no caderno primeiro e use Mostrar resposta só para conferir. Dois ou três sorteios bastam.'},
 {id:'b1x',tipo:'exs',modo:'Sozinho',min:14,t:'Exercícios',livro:[15,16,17,19,26,27],
  prof:'As quatro primeiras são as do plano. Treino e Desafio entram conforme o tempo.',
  exs:[
   {id:'b1-1',n:1,tp:'c27-distancia',q:'Determine a distância entre A(2, 3) e B(10, 3).',c:[{l:'Distância',v:8,u:'u',e:{12:'Aqui a gente subtrai os x: 10 − 2.'}}],dica:'Olhe os y: são iguais. O segmento é horizontal.',
    s:['Os dois pontos têm o mesmo y, que é 3. Então o segmento AB é horizontal.','Em segmento horizontal, basta subtrair os x: 10 − 2 = 8.','Pela fórmula dá o mesmo: d = '+raiz('(10 − 2)'+q2+' + (3 − 3)'+q2)+' = '+raiz('64 + 0')+' = 8.','A distância é '+B('8 unidades')+'.'],
    f:g9Plano({S:[{a:[2,3],b:[10,3],c:AZ,w:3,t:'8',dy:-10}],P:[{p:[2,3],t:'A'},{p:[10,3],t:'B'}],lim:[0,10,0,4],m:320})},
   {id:'b1-2',n:1,tp:'c27-distancia',q:'Determine a distância entre A(−2, 1) e B(4, 9).',c:[{l:'Distância',v:10,u:'u',e:{14:'14 é 6 + 8. Falta elevar ao quadrado, somar e tirar a raiz.',100:'100 é o que fica dentro da raiz. Falta tirar a raiz.'}}],dica:'Cuidado com o sinal: 4 − (−2) = 4 + 2.',
    s:['Diferença dos x: 4 − (−2) = 4 + 2 = 6.','Diferença dos y: 9 − 1 = 8.','Eleve ao quadrado e some: 6'+q2+' + 8'+q2+' = 36 + 64 = 100.','Tire a raiz: d = √100 = 10.','A distância é '+B('10 unidades')+'.'],
    f:g9Plano({S:[{a:[-2,1],b:[4,1],c:LA,t:'6',dy:13},{a:[4,1],b:[4,9],c:VD,t:'8',dx:11},{a:[-2,1],b:[4,9],c:AZ,w:3,t:'10',dx:-14}],P:[{p:[-2,1],t:'A'},{p:[4,9],t:'B'}],m:300})},
   {id:'b1-3',n:1,tp:'c27-ponto-medio',q:'Determine o ponto médio entre A(2, 4) e B(8, 10).',c:[{l:'M',par:[5,7],e:{'3;3':'Você subtraiu. No ponto médio a gente soma e divide por 2.','10;14':'Faltou dividir por 2.'}}],dica:'Some os x e divida por 2. Depois faça o mesmo com os y.',
    s:['x do meio: (2 + 8) ÷ 2 = 10 ÷ 2 = 5.','y do meio: (4 + 10) ÷ 2 = 14 ÷ 2 = 7.','O ponto médio é '+B('M(5, 7)')+'.','Confira: de 2 até 5 são 3 e de 5 até 8 também são 3. Está mesmo no meio.'],
    f:g9Plano({S:[{a:[2,4],b:[8,10],c:AZ,w:3}],P:[{p:[2,4],t:'A'},{p:[8,10],t:'B'},{p:[5,7],t:'M',c:VD}],m:290})},
   {id:'b1-4',n:1,tp:'c27-ponto-medio',q:'Determine o ponto médio entre A(−4, −2) e B(6, 8).',c:[{l:'M',par:[1,3],e:{'5;5':'Você subtraiu. Some: −4 + 6 e −2 + 8.','2;6':'Faltou dividir por 2.'}}],dica:'−4 + 6 é o mesmo que 6 − 4.',
    s:['x do meio: (−4 + 6) ÷ 2 = 2 ÷ 2 = 1.','y do meio: (−2 + 8) ÷ 2 = 6 ÷ 2 = 3.','O ponto médio é '+B('M(1, 3)')+'.'],
    f:g9Plano({S:[{a:[-4,-2],b:[6,8],c:AZ,w:3}],P:[{p:[-4,-2],t:'A'},{p:[6,8],t:'B'},{p:[1,3],t:'M',c:VD}],m:300})},
   {id:'b1-5',n:2,tp:'c27-distancia',q:'Determine a distância entre A(−3, −1) e B(2, 11).',c:[{l:'Distância',v:13,u:'u',e:{17:'17 é 5 + 12. Falta elevar ao quadrado antes de somar.',169:'Falta tirar a raiz de 169.'}}],dica:'11 − (−1) = 11 + 1.',
    s:['Diferença dos x: 2 − (−3) = 2 + 3 = 5.','Diferença dos y: 11 − (−1) = 11 + 1 = 12.','Some os quadrados: 25 + 144 = 169.','Tire a raiz: √169 = 13, porque 13 × 13 = 169.','A distância é '+B('13 unidades')+'.']},
   {id:'b1-6',n:3,tp:'c27-ponto-medio',q:'M(3, 2) é o ponto médio do segmento AB. Se A(1, −1), quais são as coordenadas de B?',c:[{l:'B',par:[5,5],e:{'2;0.5':'Você achou o meio entre A e M. Aqui M já é o meio e falta a outra ponta.'}}],dica:'De A até M andamos quanto? Ande a mesma coisa de novo, a partir de M.',
    s:['De A até M, o x foi de 1 para 3: andou +2.','De A até M, o y foi de −1 para 2: andou +3.','M é o meio, então de M até B anda a mesma coisa.','x de B: 3 + 2 = 5. y de B: 2 + 3 = 5.','O ponto é '+B('B(5, 5)')+'. Confira: (1 + 5) ÷ 2 = 3 e (−1 + 5) ÷ 2 = 2.'],
    f:g9Plano({S:[{a:[1,-1],b:[5,5],c:AZ,w:3}],P:[{p:[1,-1],t:'A'},{p:[3,2],t:'M',c:VD},{p:[5,5],t:'B'}],m:280})},
   {id:'b1-7',n:3,tp:'c27-distancia',q:'Determine a distância entre A(1, 2) e B(3, 6). Deixe a resposta com a raiz simplificada.',c:[{l:'Distância',v:2,u:'√5 u',e:{20:'20 fica dentro da raiz. Simplifique √20 usando 20 = 4 × 5.',4:'√4 é 2. O 4 sai da raiz como 2.'}}],dica:'Vai aparecer √20. Procure um quadrado perfeito que divide 20.',
    s:['Diferença dos x: 3 − 1 = 2. Diferença dos y: 6 − 2 = 4.','Some os quadrados: 4 + 16 = 20. Então d = √20.','20 não tem raiz exata, mas 20 = 4 × 5 e √4 = 2.','√20 = √4 × √5 = 2√5.','A distância é '+B('2√5 unidades')+', mais ou menos 4,5.']}
  ]},
 {id:'b1r',tipo:'video',modo:'Vídeo',min:0,dur:'9:37',yt:'RzA8bI_nOV0',t:'Resolução das 5 questões de geometria analítica',
  prof:'Correção comentada das questões 5 a 8 e do desafio: ponto médio, extremidade do segmento, distância até o balão, posição do segmento e coordenada desconhecida. O enunciado aparece inteiro antes de cada resolução: pause ali e deixe ele tentar primeiro. O tempo do vídeo não está somado no bloco.'}
]},
/* ------------------------------------------------ 2. ÁREA E PERÍMETRO */
{id:'b2',nome:'Área e perímetro',min:30,pag:'páginas 392 a 395',resumo:'Cerca e grama, fórmulas das figuras e o trapézio de dois jeitos',telas:[
 {id:'b2v',tipo:'video',modo:'Vídeo',min:0,dur:'8:01',yt:'X_K9x7Qxx90',t:'Área e perímetro no plano cartesiano',
  prof:'Cerca e grama, figuras planas e o trapézio cortado em duas partes. Pause antes de cada resposta e pergunte o que vem depois. Os 8 minutos não estão somados no tempo do bloco: se passar o vídeo inteiro, pule as explicações que ele já entendeu.'},
 {id:'b2a',tipo:'terreno',modo:'Explicação',min:4,t:'Cerca ou grama?',
  prof:'Dê situações e pergunte se é cerca ou grama: rodapé, piso, moldura, pintura de parede.'},
 {id:'b2b',tipo:'cartoes',modo:'Explicação',min:4,t:'Fórmulas de área',sub:'Diga a fórmula em voz alta e toque para conferir.',
  prof:'Cubra tudo e volte nas que ele errou. O perímetro de qualquer polígono é a soma de todos os lados.',
  itens:[['Quadrado',fig.quad,'l'+q2],['Retângulo',fig.ret,'b · h'],['Triângulo',fig.tri,F('b · h','2')],['Trapézio',fig.trap,F('(B + b) · h','2')],['Losango',fig.los,F('D · d','2')],['Círculo',fig.circ,'π · r'+q2]]},
 {id:'b2c',tipo:'guiado',modo:'Juntos',min:9,t:'O trapézio de dois jeitos',q:'Calcule a área e o perímetro do trapézio de vértices A(1, 1), B(11, 1), C(8, 5) e D(1, 5).',f:fTrap(),
  prof:'Peça primeiro as quatro medidas. O lado inclinado é o ponto em que ele junta esta parte com a distância entre dois pontos.',
  partes:[
   {t:'As medidas',passos:[
    {p:'Quanto mede a base maior, AB?',r:'11 − 1 = '+B('10')},
    {p:'E a base menor, DC?',r:'8 − 1 = '+B('7')},
    {p:'E a altura?',r:'5 − 1 = '+B('4'),f:fTrap({m:1})},
    {p:'E o lado inclinado, BC?',r:'Anda 3 na horizontal e 4 na vertical: '+raiz('3'+q2+' + 4'+q2)+' = √25 = '+B('5'),f:fTrap({m:1,i:1})}]},
   {t:'Área pela fórmula',passos:[
    {p:'Coloque as medidas na fórmula do trapézio.',r:'A = '+F('(10 + 7) · 4','2')},
    {p:'Termine a conta.',r:'A = '+F('17 · 4','2')+' = '+F('68','2')+' = '+B('34 u²')}]},
   {t:'Área cortando a figura',passos:[
    {p:'Em quais figuras dá para cortar o trapézio?',r:'Um retângulo de 7 por 4 e um triângulo de base 3 e altura 4.',f:fTrap({d:1})},
    {p:'Some as duas áreas.',r:'7 · 4 + '+F('3 · 4','2')+' = 28 + 6 = '+B('34 u²')+'. Deu igual.'}]},
   {t:'Perímetro',passos:[{p:'Some os quatro lados.',r:'10 + 5 + 7 + 4 = '+B('26 u'),f:fTrap({m:1,i:1})}]}],
  fim:B('Para guardar:')+' esqueceu a fórmula? Corte a figura em retângulos e triângulos.'},
 {id:'b2x',tipo:'exs',modo:'Sozinho',min:13,t:'Exercícios',livro:[20,21,32,33],
  prof:'Peça o desenho no caderno antes da conta. Nas de losango, veja se ele identifica as diagonais.',
  exs:[
   {id:'b2-1',n:1,tp:'c27-perimetro-area',q:'Um retângulo tem vértices A(1, 1), B(9, 1), C(9, 6) e D(1, 6). Determine sua área e seu perímetro.',c:[{l:'Área',v:40,u:'u²',e:{26:'26 é o perímetro. Troque os campos.',54:'Os lados são 9 − 1 e 6 − 1.'}},{l:'Perímetro',v:26,u:'u',e:{13:'13 é a soma de dois lados. O retângulo tem quatro.',40:'40 é a área. Troque os campos.'}}],dica:'O lado AB mede 9 − 1. O lado BC mede 6 − 1.',
    s:['Base: 9 − 1 = 8.','Altura: 6 − 1 = 5.','Área: 8 × 5 = '+B('40 u²')+'.','Perímetro: 8 + 5 + 8 + 5 = '+B('26 u')+'.'],
    f:g9Plano({G:[[1,1],[9,1],[9,6],[1,6]],P:g9Let([[1,1],[9,1],[9,6],[1,6]]),m:290})},
   {id:'b2-2',n:1,tp:'c27-perimetro-area',q:'Um triângulo tem vértices A(0, 0), B(6, 0) e C(0, 8). Determine sua área e seu perímetro.',c:[{l:'Área',v:24,u:'u²',e:{48:'Faltou dividir por 2.'}},{l:'Perímetro',v:24,u:'u',e:{14:'Falta o lado inclinado BC. Use Pitágoras.'}}],dica:'O lado BC é inclinado. Descubra a medida dele com Pitágoras.',
    s:['AB está no eixo x e mede 6. AC está no eixo y e mede 8. O canto em A é reto.','Área: 6 × 8 ÷ 2 = 48 ÷ 2 = '+B('24 u²')+'.','BC é a hipotenusa: '+raiz('6'+q2+' + 8'+q2)+' = '+raiz('36 + 64')+' = √100 = 10.','Perímetro: 6 + 8 + 10 = '+B('24 u')+'.','Os dois números deram 24, mas um é em u² e o outro é em u.'],
    f:g9Plano({G:[[0,0],[6,0],[0,8]],S:[{a:[6,0],b:[0,8],c:LA,w:3,t:'10',dx:12,dy:-6}],P:g9Let([[0,0],[6,0],[0,8]]),m:280})},
   {id:'b2-3',n:1,tp:'c27-perimetro-area',q:'Um losango tem diagonais de 12 cm e 16 cm. Determine sua área.',c:[{l:'Área',v:96,u:'cm²',e:{192:'Faltou dividir por 2.',28:'28 é a soma das diagonais. É preciso multiplicar e dividir por 2.'}}],dica:'Multiplique as diagonais e divida por 2.',
    s:['Fórmula do losango: '+F('D · d','2')+'.','Troque pelos números: '+F('16 · 12','2')+'.','16 × 12 = 192.','192 ÷ 2 = 96.','A área é '+B('96 cm²')+'.']},
   {id:'b2-4',n:2,tp:'c27-perimetro-area',q:'Um trapézio tem vértices A(0, 0), B(9, 0), C(6, 4) e D(0, 4). Determine sua área e seu perímetro.',c:[{l:'Área',v:30,u:'u²',e:{60:'Faltou dividir por 2.',36:'36 é 9 × 4, a área de um retângulo. Aqui a base de cima mede 6.'}},{l:'Perímetro',v:24,u:'u',e:{19:'Falta o lado inclinado BC.'}}],dica:'Bases 9 e 6, altura 4. O lado inclinado anda 3 e sobe 4.',
    s:['Base maior AB = 9. Base menor DC = 6. Altura AD = 4.','Área: (9 + 6) × 4 ÷ 2 = 15 × 4 ÷ 2 = 60 ÷ 2 = '+B('30 u²')+'.','BC anda 9 − 6 = 3 na horizontal e 4 na vertical: '+raiz('9 + 16')+' = √25 = 5.','Perímetro: 9 + 5 + 6 + 4 = '+B('24 u')+'.'],
    f:g9Plano({G:[[0,0],[9,0],[6,4],[0,4]],P:g9Let([[0,0],[9,0],[6,4],[0,4]]),m:290})},
   {id:'b2-5',n:2,tp:'c27-perimetro-area',q:'Um triângulo tem vértices A(0, 0), B(6, 0) e C(3, 4). Determine sua área e seu perímetro.',c:[{l:'Área',v:12,u:'u²',e:{24:'Faltou dividir por 2.'}},{l:'Perímetro',v:16,u:'u'}],dica:'A altura vai de C até o eixo x. AC e BC têm a mesma medida.',
    s:['Base AB = 6. A altura é o y de C, que é 4.','Área: 6 × 4 ÷ 2 = '+B('12 u²')+'.','AC anda 3 e sobe 4: '+raiz('9 + 16')+' = 5.','BC também anda 3 e sobe 4, então mede 5.','Perímetro: 6 + 5 + 5 = '+B('16 u')+'.'],
    f:g9Plano({G:[[0,0],[6,0],[3,4]],S:[{a:[3,4],b:[3,0],c:LA,d:1}],P:g9Let([[0,0],[6,0],[3,4]]),m:260})},
   {id:'b2-6',n:2,tp:'c27-perimetro-area',q:'Uma praça circular tem 10 m de diâmetro. Qual é a área da praça? Use π = 3,14.',c:[{l:'Área',v:78.5,u:'m²',e:{314:'Você usou o diâmetro no lugar do raio.',31.4:'31,4 m é o comprimento da volta. A área é π · r².'}}],dica:'A fórmula usa o raio, e o enunciado deu o diâmetro.',
    s:['Raio: 10 ÷ 2 = 5 m.','Área do círculo: π · r'+q2+' = 3,14 × 5'+q2+'.','5'+q2+' = 25.','3,14 × 25 = 78,5.','A área é '+B('78,5 m²')+'.']},
   {id:'b2-7',n:3,tp:'c27-perimetro-area',q:'Um losango tem vértices A(0, 3), B(4, 0), C(8, 3) e D(4, 6). Determine sua área e seu perímetro.',c:[{l:'Área',v:24,u:'u²',e:{48:'Faltou dividir por 2.'}},{l:'Perímetro',v:20,u:'u'}],dica:'As diagonais são AC e BD. O lado sai pela distância de A até B.',
    s:['Diagonal AC é horizontal: 8 − 0 = 8.','Diagonal BD é vertical: 6 − 0 = 6.','Área: 8 × 6 ÷ 2 = '+B('24 u²')+'.','Lado AB: anda 4 e desce 3, então mede '+raiz('16 + 9')+' = 5.','Os quatro lados do losango são iguais: 4 × 5 = '+B('20 u')+'.'],
    f:g9Plano({G:[[0,3],[4,0],[8,3],[4,6]],S:[{a:[0,3],b:[8,3],c:LA,d:1},{a:[4,0],b:[4,6],c:LA,d:1}],P:g9Let([[0,3],[4,0],[8,3],[4,6]]),m:280})}
  ]}
]},
/* ------------------------------------------------ INTERVALO */
{id:'int',nome:'Intervalo',min:10,resumo:'Água, banheiro e celular',semFormula:1,telas:[{id:'int1',tipo:'pausa',modo:'Pausa',min:10,t:'Intervalo'}]},
/* ------------------------------------------------ 3. PRISMAS */
{id:'b3',nome:'Cubos, blocos e prismas',min:35,pag:'páginas 398 a 404',resumo:'Volume em camadas, conversões e área da base vezes altura',telas:[
 {id:'b3v',tipo:'video',modo:'Vídeo',min:0,dur:'8:18',yt:'P1MBB9i0tI4',t:'Volume de cubos, paralelepípedos e prismas',
  prof:'Cubinhos, litros, caixas e prismas. Pause antes de cada resposta e pergunte o que vem depois. Os 8 minutos não estão somados no tempo do bloco: se passar o vídeo inteiro, pule as explicações que ele já entendeu.'},
 {id:'b3a',tipo:'unidades',modo:'Explicação',min:6,t:'Volume e conversões',
  prof:'Reforce que em unidades cúbicas cada degrau vale 1.000. É o erro mais comum nos problemas de litros.',
  itens:[['2 m³ em litros','2.000 L','2 × 1.000'],['500 L em m³','0,5 m³','500 ÷ 1.000'],['250 cm³ em mL','250 mL','1 cm³ = 1 mL'],['4 dm³ em litros','4 L','1 dm³ = 1 L'],['3 dm³ em cm³','3.000 cm³','3 × 1.000'],['7.000 cm³ em litros','7 L','7.000 ÷ 1.000']]},
 {id:'b3b',tipo:'cubo',modo:'Explicação',min:5,t:'Cubo: e se a aresta dobrar?',
  prof:'Pergunte o palpite antes de tocar em Dobrar. Quase todo mundo diz 2 vezes. As questões 11 a 13 do livro usam essa ideia, e as respostas escritas à mão estão incompletas: vale refazer com ele.'},
 {id:'b3c',tipo:'camadas',modo:'Explicação',min:3,t:'Paralelepípedo em camadas',c:10,l:6,h:4,
  prof:'A ideia de camada explica todos os prismas: área da base vezes quantas camadas.'},
 {id:'b3d',tipo:'guiado',modo:'Juntos',min:4,t:'Prisma triangular',q:'A base é um triângulo de base 6 cm e altura 4 cm. A altura do prisma é 10 cm. Qual é o volume?',f:g9PrismaTri('6 cm','4 cm','10 cm'),
  prof:'Existem duas alturas aqui: a do triângulo e a do prisma. Peça que ele aponte cada uma.',
  partes:[{t:'',passos:[
    {p:'O que precisamos descobrir primeiro?',r:'A '+B('área da base')+'. Em todo prisma, V = A<sub>b</sub> · h.'},
    {p:'Qual é a área do triângulo?',r:'A<sub>b</sub> = '+F('6 · 4','2')+' = '+F('24','2')+' = '+B('12 cm²')},
    {p:'Agora multiplique pela altura do prisma.',r:'V = 12 · 10 = '+B('120 cm³')}]}],
  fim:B('Para guardar:')+' em qualquer prisma, ache a área da base e multiplique pela altura.'},
 {id:'b3e',tipo:'guiado',modo:'Juntos',min:6,t:'Prisma hexagonal regular',q:'A base é um hexágono regular de lado 4 cm. A altura do prisma é 10 cm. Qual é o volume?',f:g9Solido(6,'prisma',0,'base'),
  prof:'Deixe o √3 na resposta. Só troque por 1,7 se o enunciado pedir.',
  partes:[
   {t:'A base',passos:[
    {p:'Em quantos triângulos equiláteros o hexágono se divide?',r:'Em '+B('6')+', todos com lado 4 cm.',f:g9Reg(6,'4 cm','','',1)},
    {p:'Qual é a área de um triângulo equilátero de lado 4 cm?',r:F('l'+q2+' · √3','4')+' = '+F('16√3','4')+' = '+B('4√3 cm²')},
    {p:'E a do hexágono inteiro?',r:'6 · 4√3 = '+B('24√3 cm²')},
    {p:'Confira pela fórmula direta.',r:'A<sub>b</sub> = '+F('3 · l'+q2+' · √3','2')+' = '+F('3 · 16 · √3','2')+' = '+F('48√3','2')+' = '+B('24√3 cm²')}]},
   {t:'O volume',passos:[{p:'Multiplique pela altura.',r:'V = 24√3 · 10 = '+B('240√3 cm³'),f:g9Solido(6,'prisma',0,'base')}]}],
  fim:B('Para guardar:')+' hexágono regular são 6 triângulos equiláteros.'},
 {id:'b3x',tipo:'exs',modo:'Sozinho',min:11,t:'Exercícios',livro:[3,7,8,10,13,14,15,16,20],
  prof:'As cinco primeiras são as do plano. Depois delas, faça com ele as questões 11 a 13 do livro.',
  exs:[
   {id:'b3-1',n:1,tp:'c28-volume-prismas',q:'Calcule o volume de um cubo de aresta 6 cm.',c:[{l:'Volume',v:216,u:'cm³',e:{36:'36 é a área de uma face. Falta multiplicar por 6 mais uma vez.',18:'18 é 6 × 3. Faça 6 × 6 × 6.'}}],dica:'No cubo, V = a'+q3+'.',
    s:['Fórmula do cubo: V = a'+q3+'.','V = 6'+q3+' = 6 × 6 × 6.','6 × 6 = 36.','36 × 6 = 216.','O volume é '+B('216 cm³')+'.']},
   {id:'b3-2',n:1,tp:'c28-volume-prismas',q:'Calcule o volume de uma caixa de dimensões 12 cm, 5 cm e 4 cm.',c:[{l:'Volume',v:240,u:'cm³',e:{21:'21 é a soma. É preciso multiplicar as três medidas.',60:'60 é só a base. Falta multiplicar pela altura.'}}],dica:'Multiplique as três dimensões.',
    s:['Fórmula do paralelepípedo: V = c · l · h.','Base: 12 × 5 = 60.','60 × 4 = 240.','O volume é '+B('240 cm³')+'.'],f:g9Caixa(12,5,4,'12 cm','5 cm','4 cm')},
   {id:'b3-3',n:1,tp:'c28-volume-prismas',q:'Um prisma tem área da base de 30 cm² e altura de 8 cm. Qual é o seu volume?',c:[{l:'Volume',v:240,u:'cm³',e:{120:'Você dividiu por 2. A área da base já está pronta, é só multiplicar.',80:'Dividir por 3 é só para pirâmide e cone.'}}],dica:'A área da base já foi dada.',
    s:['Fórmula do prisma: V = A<sub>b</sub> · h.','A área da base já veio pronta: 30 cm².','V = 30 × 8 = 240.','O volume é '+B('240 cm³')+'.']},
   {id:'b3-4',n:1,tp:'c28-unidades-volume',q:'Converta 3,5 m³ para litros.',c:[{l:'Capacidade',v:3500,u:'L',e:{350:'Cada m³ tem 1.000 L, não 100 L.',35:'Multiplique por 1.000: a vírgula anda três casas.'}}],dica:'1 m³ = 1.000 L.',
    s:['1 m³ tem 1.000 litros.','Multiplique por 1.000: 3,5 × 1.000.','A vírgula anda três casas para a direita: 3,500 vira 3.500.','São '+B('3.500 L')+'.']},
   {id:'b3-5',n:1,tp:'c28-volume-prismas',q:'Uma caixa tem volume de 600 cm³, comprimento de 10 cm e largura de 5 cm. Qual é a sua altura?',c:[{l:'Altura',v:12,u:'cm',e:{60:'Você dividiu só pelo comprimento. Falta dividir pela largura.',50:'50 é a área da base. Agora faça 600 ÷ 50.',30000:'Aqui o volume já foi dado. É preciso dividir.'}}],dica:'Volume dividido pela área da base dá a altura.',
    s:['V = c · l · h, então 600 = 10 · 5 · h.','10 × 5 = 50, então 600 = 50 · h.','h = 600 ÷ 50 = 12.','A altura é '+B('12 cm')+'.','Confira: 10 × 5 × 12 = 600.']},
   {id:'b3-6',n:2,tp:'c28-semelhanca-solidos',q:'A aresta de um cubo foi multiplicada por 3. O volume ficou quantas vezes maior?',c:[{l:'Vezes',v:27,e:{3:'O volume tem três dimensões, e as três triplicam.',9:'9 vezes é o que acontece com a área de uma face.'}}],dica:'Teste com uma aresta de 1 cm que passa a ter 3 cm.',
    s:['Pense em um cubo de aresta 1 cm: volume 1 cm³.','Com a aresta 3 vezes maior: 3'+q3+' = 3 × 3 × 3 = 27 cm³.','O volume ficou '+B('27 vezes')+' maior.','Regra: se a aresta fica k vezes maior, o volume fica k'+q3+' vezes maior.'],f:g9Semelhantes('cubo',2.6,'1','3')},
   {id:'b3-7',n:2,tp:'c28-volume-prismas',q:'A base de um prisma é um triângulo retângulo de catetos 3 cm e 4 cm. A altura do prisma é 10 cm. Qual é o volume?',c:[{l:'Volume',v:60,u:'cm³',e:{120:'Faltou dividir por 2 na área do triângulo.'}}],dica:'No triângulo retângulo, um cateto é a base e o outro é a altura.',
    s:['Área da base: 3 × 4 ÷ 2 = 12 ÷ 2 = 6 cm².','Volume: 6 × 10 = 60.','O volume é '+B('60 cm³')+'.'],f:g9PrismaTri('4 cm','3 cm','10 cm',1)},
   {id:'b3-8',n:3,tp:'c28-unidades-volume',q:'Um aquário tem 50 cm de comprimento, 40 cm de largura e 30 cm de altura. Quantos litros cabem nele?',c:[{l:'Capacidade',v:60,u:'L',e:{60000:'60.000 é em cm³. Passe para litros dividindo por 1.000.'}}],dica:'1.000 cm³ = 1 L.',
    s:['Volume: 50 × 40 × 30.','50 × 40 = 2.000 e 2.000 × 30 = 60.000 cm³.','1.000 cm³ = 1 L, então divida por 1.000.','60.000 ÷ 1.000 = '+B('60 L')+'.','Outro caminho: 5 dm × 4 dm × 3 dm = 60 dm³ = 60 L.']},
   {id:'b3-9',n:3,tp:'c28-volume-prismas',q:'Um prisma hexagonal regular tem aresta da base de 2 cm e altura de 5 cm. Qual é o volume?',c:[{l:'Volume',v:30,u:'√3 cm³',e:{6:'6√3 é a área da base. Falta multiplicar pela altura.',60:'Faltou dividir por 2 na fórmula da base.'}}],dica:'A<sub>b</sub> = '+F('3 · l'+q2+' · √3','2')+'.',
    s:['Área da base: '+F('3 · 2'+q2+' · √3','2')+' = '+F('12√3','2')+' = 6√3 cm².','Volume: 6√3 × 5 = 30√3.','O volume é '+B('30√3 cm³')+'.']}
  ]}
]},
/* ------------------------------------------------ 4. CILINDRO, CONE E PIRÂMIDE */
{id:'b4',nome:'Cilindro, cone e pirâmide',min:30,pag:'páginas 405 a 409',resumo:'Três cones enchem um cilindro, e quando dividir por 3',form:'b3',telas:[
 {id:'b4v',tipo:'video',modo:'Vídeo',min:0,dur:'8:19',yt:'1bPKCWSfBv8',t:'Volume de cilindros, cones e pirâmides',
  prof:'Círculo, cilindro, cone e pirâmide. Pause antes de cada resposta e pergunte o que vem depois. Os 8 minutos não estão somados no tempo do bloco: se passar o vídeo inteiro, pule as explicações que ele já entendeu.'},
 {id:'b4a',tipo:'guiado',modo:'Juntos',min:3,t:'Raio, diâmetro e círculo',q:'Um círculo tem 10 cm de diâmetro. Qual é a área dele? Use π = 3,14.',f:g9Cil(5,3,'10 cm','',1),
  prof:'Muita questão dá o diâmetro de propósito. Crie o hábito de circular essa palavra no enunciado.',
  partes:[{t:'',passos:[
    {p:'O 10 cm da figura é raio ou diâmetro?',r:'É o '+B('diâmetro')+': atravessa o círculo passando pelo centro.'},
    {p:'Quanto mede o raio?',r:'r = 10 ÷ 2 = '+B('5 cm'),f:g9Cil(5,3,'5 cm','')},
    {p:'E a área do círculo?',r:'A = π · r'+q2+' = 3,14 · 25 = '+B('78,5 cm²')}]}]},
 {id:'b4b',tipo:'cones',modo:'Explicação',min:3,t:'Quantos cones enchem o cilindro?',
  prof:'Peça o palpite antes de despejar. O desenho substitui a experiência com água.'},
 {id:'b4c',tipo:'guiado',modo:'Juntos',min:5,t:'Cilindro e cone lado a lado',q:'Os dois têm raio 3 cm e altura 10 cm. Calcule os volumes com π = 3,14.',f:'<div class="au-par">'+g9Cil(3,10,'3 cm','10 cm')+g9Cone(3,10,'3 cm','10 cm')+'</div>',
  prof:'Depois do cilindro, pergunte como sair direto para o cone sem refazer a conta.',
  partes:[
   {t:'Cilindro',passos:[
    {p:'Qual é a fórmula?',r:'V = π · r'+q2+' · h. É área da base vezes altura, como nos prismas.'},
    {p:'Troque pelos números.',r:'V = 3,14 · 3'+q2+' · 10 = 3,14 · 9 · 10'},
    {p:'Quanto dá?',r:'3,14 · 90 = '+B('282,6 cm³')}]},
   {t:'Cone',passos:[
    {p:'O que muda na fórmula?',r:'Divide por 3: V = '+F('π · r'+q2+' · h','3')},
    {p:'Quanto dá?',r:F('282,6','3')+' = '+B('94,2 cm³')}]}],
  fim:B('Para guardar:')+' mesma base e mesma altura, o cone é um terço do cilindro.'},
 {id:'b4d',tipo:'guiado',modo:'Juntos',min:4,t:'Pirâmide',q:'Uma pirâmide tem base quadrada de lado 6 cm e altura de 10 cm. Qual é o volume?',f:g9Pir('6 cm','10 cm'),
  prof:'Compare com o prisma de mesma base e altura: 360 cm³. A pirâmide é um terço.',
  partes:[{t:'',passos:[
    {p:'Qual é a área da base?',r:'A<sub>b</sub> = 6'+q2+' = '+B('36 cm²')},
    {p:'Qual é a fórmula da pirâmide?',r:'V = '+F('A<sub>b</sub> · h','3')},
    {p:'Quanto dá?',r:'V = '+F('36 · 10','3')+' = '+F('360','3')+' = '+B('120 cm³')}]}],
  fim:B('Para guardar:')+' cone e pirâmide têm uma ponta. Tem ponta, divide por 3.'},
 {id:'b4e',tipo:'cartoes',modo:'Explicação',min:2,t:'Quadro das fórmulas de volume',sub:'Diga a fórmula em voz alta e toque para conferir.',
  prof:'Este quadro também abre no botão Fórmulas durante toda a segunda metade da aula.',
  itens:[['Cubo',sol.cubo,'a'+q3],['Paralelepípedo',sol.par,'c · l · h'],['Prisma',sol.pri,'A<sub>b</sub> · h'],['Cilindro',sol.cil,'π · r'+q2+' · h'],['Pirâmide',sol.pir,F('A<sub>b</sub> · h','3')],['Cone',sol.cone,F('π · r'+q2+' · h','3')]]},
 {id:'b4f',tipo:'qual',modo:'Sozinho',min:3,t:'Qual fórmula você usaria?',
  prof:'Sem conta. O objetivo é ele reconhecer o sólido e escolher a fórmula sem dica sua.',
  ops:[['cubo','a'+q3],['par','c · l · h'],['pri','A<sub>b</sub> · h'],['cil','π · r'+q2+' · h'],['pir',F('A<sub>b</sub> · h','3')],['cone',F('π · r'+q2+' · h','3')]],
  qs:[
   {q:'Casquinha de sorvete: base redonda e uma ponta.',a:'cone',d:'Base redonda usa π · r². Tem ponta, divide por 3.'},
   {q:'Dado de jogar, com todas as arestas iguais.',a:'cubo',d:'Todas as arestas iguais: é um cubo.'},
   {q:'Caixa d’água redonda, reta de cima a baixo.',a:'cil',d:'Duas bases redondas iguais e nenhuma ponta: é um cilindro.'},
   {q:'Barraca de base quadrada que termina em uma ponta.',a:'pir',d:'Base quadrada e uma ponta: é uma pirâmide, divide por 3.'},
   {q:'Piscina de 8 m por 5 m por 2 m.',a:'par',d:'Três medidas diferentes e cantos retos: é um paralelepípedo.'},
   {q:'Peça com duas bases triangulares iguais e 10 cm de altura.',a:'pri',d:'Duas bases iguais que não são redondas: é um prisma. Primeiro ache a área do triângulo.'}]},
 {id:'b4x',tipo:'exs',modo:'Sozinho',min:10,t:'Exercícios',livro:[22,23,24,25,29,34],
  prof:'Nas três primeiras, π = 3. Confira sempre se ele usou o raio, e não o diâmetro.',
  exs:[
   {id:'b4-1',n:1,tp:'c28-cilindro-cone-piramide',q:'Calcule o volume de um cilindro de raio 4 cm e altura 5 cm. Use π = 3.',c:[{l:'Volume',v:240,u:'cm³',e:{60:'60 é 3 × 4 × 5. O raio precisa estar ao quadrado.',80:'Você dividiu por 3. O cilindro não tem ponta.',120:'4² é 16, não 8.'}}],dica:'V = π · r'+q2+' · h, e 4'+q2+' = 16.',
    s:['Fórmula do cilindro: V = π · r'+q2+' · h.','V = 3 · 4'+q2+' · 5 = 3 · 16 · 5.','3 × 16 = 48.','48 × 5 = 240.','O volume é '+B('240 cm³')+'.'],f:g9Cil(4,5,'4 cm','5 cm')},
   {id:'b4-2',n:1,tp:'c28-cilindro-cone-piramide',q:'Calcule o volume de um cone de raio 4 cm e altura 5 cm. Use π = 3.',c:[{l:'Volume',v:80,u:'cm³',e:{240:'240 é o cilindro. O cone tem ponta: divida por 3.'}}],dica:'É um terço do cilindro da questão anterior.',
    s:['Fórmula do cone: V = '+F('π · r'+q2+' · h','3')+'.','Em cima dá a conta do cilindro: 3 · 16 · 5 = 240.','Divida por 3: 240 ÷ 3 = 80.','O volume é '+B('80 cm³')+'.'],f:g9Cone(4,5,'4 cm','5 cm')},
   {id:'b4-3',n:1,tp:'c28-cilindro-cone-piramide',q:'Calcule o volume de uma pirâmide de base quadrada de lado 8 cm e altura 6 cm.',c:[{l:'Volume',v:128,u:'cm³',e:{384:'384 é o prisma. A pirâmide tem ponta: divida por 3.',32:'A área da base é 8 × 8 = 64, não 8 × 2.',192:'Você dividiu por 2. Na pirâmide é por 3.'}}],dica:'Primeiro a área da base: 8 × 8.',
    s:['Área da base: 8'+q2+' = 64 cm².','Fórmula: V = '+F('A<sub>b</sub> · h','3')+' = '+F('64 · 6','3')+'.','64 × 6 = 384.','384 ÷ 3 = 128.','O volume é '+B('128 cm³')+'.'],f:g9Pir('8 cm','6 cm')},
   {id:'b4-4',n:2,tp:'c28-cilindro-cone-piramide',q:'Uma lata cilíndrica tem diâmetro de 10 cm e altura de 8 cm. Qual é o volume? Use π = 3.',c:[{l:'Volume',v:600,u:'cm³',e:{2400:'Você usou o diâmetro no lugar do raio. O raio é 5.',120:'O raio precisa estar ao quadrado: 5² = 25.'}}],dica:'Raio é metade do diâmetro.',
    s:['Raio: 10 ÷ 2 = 5 cm.','V = 3 · 5'+q2+' · 8 = 3 · 25 · 8.','3 × 25 = 75.','75 × 8 = 600.','O volume é '+B('600 cm³')+'.']},
   {id:'b4-5',n:2,tp:'c28-cilindro-cone-piramide',q:'Um cone tem raio 6 cm e altura 10 cm. Qual é o volume? Use π = 3,14.',c:[{l:'Volume',v:376.8,u:'cm³',e:{1130.4:'Faltou dividir por 3.',62.8:'O raio precisa estar ao quadrado: 6² = 36.'}}],dica:'Divida 36 por 3 antes de multiplicar. Fica bem mais fácil.',
    s:['V = '+F('3,14 · 6'+q2+' · 10','3')+' = '+F('3,14 · 36 · 10','3')+'.','Simplifique antes: 36 ÷ 3 = 12.','V = 3,14 × 12 × 10 = 3,14 × 120.','3,14 × 120 = 376,8.','O volume é '+B('376,8 cm³')+'.']},
   {id:'b4-6',n:3,tp:'c28-cilindro-cone-piramide',q:'Uma pirâmide de base quadrada de lado 5 cm tem volume de 100 cm³. Qual é a sua altura?',c:[{l:'Altura',v:12,u:'cm',e:{4:'4 seria a altura de um prisma. Na pirâmide há uma divisão por 3.'}}],dica:'Desfaça a divisão por 3: multiplique o volume por 3 primeiro.',
    s:['Área da base: 5'+q2+' = 25 cm².','100 = '+F('25 · h','3')+'.','Multiplique os dois lados por 3: 300 = 25 · h.','h = 300 ÷ 25 = 12.','A altura é '+B('12 cm')+'. Confira: 25 × 12 ÷ 3 = 100.']},
   {id:'b4-7',n:3,tp:'c28-unidades-volume',q:'Uma caixa d’água cilíndrica tem raio de 1 m e altura de 2 m. Quantos litros cabem nela? Use π = 3,14.',c:[{l:'Capacidade',v:6280,u:'L',e:{6.28:'6,28 é em m³. Passe para litros multiplicando por 1.000.',628:'Cada m³ tem 1.000 L, não 100 L.'}}],dica:'Ache o volume em m³ e depois multiplique por 1.000.',
    s:['V = 3,14 · 1'+q2+' · 2 = 6,28 m³.','1 m³ = 1.000 L.','6,28 × 1.000 = 6.280.','Cabem '+B('6.280 L')+'.']}
  ]}
]},
/* ------------------------------------------------ 5. MINISSIMULADO */
{id:'sim',nome:'Minissimulado',min:25,resumo:'5 questões em 15 minutos, correção e o que revisar em casa',semFormula:1,telas:[
 {id:'sim1',tipo:'simulado',modo:'Prova',min:22,t:'Minissimulado',tempo:15,
  prof:'Saia de perto e não dê dicas. Na correção, você pode mudar os pontos de cada questão se o raciocínio estava certo.',
  qs:[
   {id:'s1',tp:'c27-distancia',t:'Distância e ponto médio',q:'Dados os pontos A(−2, 2) e B(4, 10), determine a distância entre eles e as coordenadas do ponto médio.',c:[{l:'Distância',v:10,u:'u',pts:1},{l:'Ponto médio',par:[1,6],pts:1}],
    s:['Diferença dos x: 4 − (−2) = 6. Diferença dos y: 10 − 2 = 8.','Distância: '+raiz('36 + 64')+' = √100 = '+B('10 u')+'.','x do meio: (−2 + 4) ÷ 2 = 1. y do meio: (2 + 10) ÷ 2 = 6.','Ponto médio: '+B('(1, 6)')+'.']},
   {id:'s2',tp:'c27-perimetro-area',t:'Área e perímetro',q:'Um terreno retangular tem vértices A(1, 2), B(9, 2), C(9, 8) e D(1, 8). Cada unidade equivale a 1 metro. Determine a área e o perímetro.',c:[{l:'Área',v:48,u:'m²',pts:1},{l:'Perímetro',v:28,u:'m',pts:1}],
    s:['Base: 9 − 1 = 8 m. Altura: 8 − 2 = 6 m.','Área: 8 × 6 = '+B('48 m²')+'.','Perímetro: 8 + 6 + 8 + 6 = '+B('28 m')+'.']},
   {id:'s3',tp:'c28-unidades-volume',t:'Volume e capacidade',q:'Uma piscina tem 8 metros de comprimento, 5 metros de largura e 2 metros de profundidade. Quantos litros de água são necessários para enchê-la completamente?',c:[{l:'Capacidade',v:80000,u:'L',pts:2}],
    s:['Volume: 8 × 5 × 2 = 80 m³.','1 m³ = 1.000 L.','80 × 1.000 = '+B('80.000 L')+'.']},
   {id:'s4',tp:'c28-cilindro-cone-piramide',t:'Cilindro',q:'Uma lata cilíndrica tem diâmetro de 8 cm e altura de 10 cm. Determine o volume. Use π = 3.',c:[{l:'Volume',v:480,u:'cm³',pts:2}],
    s:['Raio: 8 ÷ 2 = 4 cm.','V = π · r'+q2+' · h = 3 · 16 · 10.','V = '+B('480 cm³')+'.']},
   {id:'s5',tp:'c28-cilindro-cone-piramide',t:'Pirâmide',q:'Uma pirâmide tem base quadrada de lado 6 cm e altura de 9 cm. Determine o volume.',c:[{l:'Volume',v:108,u:'cm³',pts:2}],
    s:['Área da base: 6 × 6 = 36 cm².','V = '+F('36 · 9','3')+' = '+F('324','3')+'.','V = '+B('108 cm³')+'.']}
  ]},
 {id:'sim2',tipo:'fim',modo:'Fechamento',min:3,t:'Como foi a aula'}
]}
]});
})();
