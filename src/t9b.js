/* ===== 9º ANO — CAPÍTULO 28: VOLUME DE SÓLIDOS GEOMÉTRICOS ===== */
var G9_BASE={3:['triangular','triângulo'],4:['quadrangular','quadrilátero'],5:['pentagonal','pentágono'],6:['hexagonal','hexágono'],7:['heptagonal','heptágono'],8:['octogonal','octógono'],10:['decagonal','decágono']};
function g9u3(u){return function(x){return n(x,6)+' '+u+'³';};}
var g9cm3=g9u3('cm'),g9m3=g9u3('m');
function g9un(u){return function(x){return n(x,6)+' '+u;};}
function g9mai(t){return t.charAt(0).toUpperCase()+t.slice(1);}

topic({id:'c28-solidos',nome:'Prismas e pirâmides: bases, faces, vértices, arestas e classificação',ano:'9º ano',area:'Geometria',
tags:'capítulo 28 volume de sólidos geométricos poliedros prisma reto prisma oblíquo pirâmide regular bases faces laterais vértices arestas classificação tetraedro altura',
gen:function(r,i){
  var NS=[3,4,5,6,8],dado=function(q,a,c,s){return {q:q,a:n(a),o:g9Er(a,c,function(x){return n(x);},1),s:s};};
  return mix(i,[
/* contar no prisma */
function(){var N=r.p(NS),w=r.i(0,2),b=G9_BASE[N],nm=['faces','vértices','arestas'][w],v=[N+2,2*N,3*N][w];
  return dado('Um prisma tem bases em forma de '+b[1]+'. '+(w===1?'Quantos ':'Quantas ')+nm+' ele tem ao todo?'+(N<7?g9Solido(N,'prisma',0,''):''),v,w===0?[N,N+1,2*N,N+3]:w===1?[N,N+1,3*N,N+2]:[2*N,N,2*N+1,N+2],
  [
    `<b>O que a questão pede:</b> conte ${nm} no prisma.`,
    `<b>O que já sabemos:</b> a base é um ${b[1]}, com ${N} lados. ${['Faces são superfícies planas.','Vértices são os cantos.','Arestas são as linhas onde duas faces se encontram.'][w]}`,
    `<b>A ideia:</b> imagine montar uma caixa. ${['Coloque uma parede em cada lado da base. Inclua também o fundo e a tampa.','Cada canto do fundo tem um correspondente na tampa. Forme dois grupos iguais.','Conte a borda do fundo, a borda da tampa e as ligações entre os cantos correspondentes.'][w]}`,
    `<b>Contando:</b> ${[N+' + 2', '2 × '+N,'3 × '+N][w]} = ${v} ${nm}.`,
    `<b>Conferindo:</b> ${[v+' − 2',v+' ÷ 2',v+' ÷ 3'][w]} = ${N}, o número de lados da base.`,
    `<b>Cuidado:</b> se você contar só o que vê de frente, pode deixar de fora a parte de trás.`
  ]);},
/* contar na pirâmide */
function(){var N=r.p(NS),w=r.i(0,2),b=G9_BASE[N],nm=['faces','vértices','arestas'][w],v=[N+1,N+1,2*N][w];
  return dado('Uma pirâmide tem base em forma de '+b[1]+'. '+(w===1?'Quantos ':'Quantas ')+nm+' ela tem ao todo?'+(N<7?g9Solido(N,'piramide',0,''):''),v,w===2?[3*N,N,N+1,N+2]:[N,N+2,2*N,3*N],
  [
    `<b>O que a questão pede:</b> conte ${nm} na pirâmide.`,
    `<b>O que já sabemos:</b> a base é um ${b[1]} de ${N} lados. ${['As faces são as superfícies planas.','Os vértices são os cantos.','As arestas são os traços onde duas faces se encontram.'][w]}`,
    `<b>A ideia:</b> ${['Imagine um triângulo apoiado em cada lado da base. Conte esses triângulos e acrescente o fundo.','Percorra os cantos da base e acrescente a ponta onde todos os triângulos se encontram.','Cada canto da base tem uma ligação com o topo. Há tantas ligações quanto lados na base.'][w]}`,
    `<b>Somando:</b> ${N} + ${w===2?N:1} = ${v} ${nm}.`,
    `<b>Conferindo:</b> ${w===2?v+' ÷ 2':v+' − 1'} = ${N}. Você recupera o número de lados da base.`,
    `<b>Cuidado:</b> ${w===2?'contar só os lados do fundo deixa de fora todas as ligações com a ponta.':'a pirâmide termina numa única ponta. Não imagine uma segunda base no alto.'}`
  ]);},
/* parte destacada */
function(){var pir=r.f()<.5,N=r.p([4,5,6]),L=[['aresta-base','Aresta da base'],['aresta-lateral','Aresta lateral'],['vertice','Vértice'],['base','Base'],['face','Face lateral'],['altura','Altura']],k=r.i(0,5),ex=['É um lado do polígono da base.',pir?'Ela liga um vértice da base ao vértice da pirâmide (o topo).':'Ela liga um vértice de uma base ao vértice correspondente da outra base.',pir?'É a ponta onde todas as faces laterais se encontram.':'É o canto onde as arestas se encontram.',pir?'É o polígono em que a pirâmide se apoia. A pirâmide tem só uma base.':'É um dos dois polígonos iguais e paralelos do prisma.',pir?'Na pirâmide, toda face lateral é um triângulo.':'No prisma reto, toda face lateral é um retângulo.',pir?'É a distância do vértice até o plano da base, medida em ângulo de 90°.':'É a distância entre as duas bases, medida em ângulo de 90°.'][k];
  return {q:'Como se chama a parte destacada em laranja '+(pir?'na pirâmide':'no prisma')+'?'+g9Solido(N,pir?'piramide':'prisma',0,L[k][0],' com uma parte destacada'),a:L[k][1],o:r.sh(L.filter(function(_,j){return j!==k&&!(k===5&&j===1)&&!(k===1&&j===5);})).slice(0,3).map(function(x){return x[1];}),s:[
    `<b>O que a questão pede:</b> identifique a parte laranja da figura.`,
    `<b>O que já sabemos:</b> você está olhando ${pir?'uma pirâmide, com uma base e uma ponta':'um prisma, com duas bases iguais e paralelas'}.`,
    `<b>A ideia:</b> observe o que a cor cobre. Um ponto pode marcar um vértice, ou canto. Uma superfície plana inteira é uma face. Uma linha na junção de duas faces é uma aresta.`,
    `<b>Observando:</b> ${ex}`,
    `<b>Identificando:</b> a marca indica <b>${L[k][1].toLowerCase()}</b>.`,
    `<b>Conferindo:</b> ${['siga o contorno da base. O trecho está nele.','siga a borda que sai da base em direção ao alto.','vários traços chegam a esse único ponto.','a cor ocupa todo o fundo ou toda a tampa.','a região faz parte da parede do sólido.','a medida faz um canto reto com a base.'][k]}`,
    `<b>Cuidado:</b> ${k===5?'altura é a distância mais curta até o plano da base. Um caminho inclinado é maior.':'uma borda é só uma linha. Uma face inclui toda a região dentro do contorno.'}`
  ]};},
/* reto ou oblíquo, com figura */
function(){var N=r.p([3,4,5,6]),ob=r.f()<.5?r.p([-34,34]):0,b=G9_BASE[N][0],T=['Prisma '+b+' reto','Prisma '+b+' oblíquo','Pirâmide '+b+' reta','Pirâmide '+b+' oblíqua'],pir=r.f()<.35,k=(pir?2:0)+(ob?1:0);
  return {q:'Observe o sólido. Como ele é classificado?'+g9Solido(N,pir?'piramide':'prisma',ob,''),a:T[k],o:T.filter(function(_,j){return j!==k;}),s:[
    `<b>O que a questão pede:</b> descubra o nome completo da figura.`,
    `<b>O que já sabemos:</b> as faces são as superfícies planas. Observe primeiro quantas bases há. Depois conte os lados de uma delas.`,
    `<b>A ideia:</b> a base dá parte do nome. Para saber se há inclinação, observe ${pir?'a posição da ponta em relação ao centro da base':'como as bordas laterais saem da base'}.`,
    `<b>Tipo:</b> ${pir?'as paredes se encontram numa ponta. É uma pirâmide.':'duas bases iguais e paralelas indicam um prisma.'}`,
    `<b>Base:</b> ${N} lados dão a classificação ${b}.`,
    `<b>Posição:</b> ${pir?(ob?'a ponta está deslocada para o lado':'a ponta fica sobre o centro'):(ob?'as bordas laterais saem inclinadas':'as bordas laterais fazem 90° com a base, como o canto de uma folha')}.`,
    `<b>Conferindo:</b> reúna as características. <b>${T[k]}</b>.`,
    `<b>Cuidado:</b> ${pir?'mesmo na pirâmide reta as paredes se inclinam. Olhe o topo.':'uma base pode parecer inclinada pelo ângulo do desenho. Compare as bordas que ligam as duas bases.'}`
  ]};},
/* faces laterais */
function(){var N=r.p([3,4,5,6,8]),pir=r.f()<.5,b=G9_BASE[N],a=N+(pir?' triângulos':' retângulos');return {q:(pir?'Quais são as faces laterais de uma pirâmide ':'Quais são as faces laterais de um prisma reto ')+b[0]+'?',a:a,o:g9Et(a,[N+(pir?' retângulos':' triângulos'),(pir?'1 ':'2 ')+b[1]+(pir?'':'s'),(N+1)+(pir?' triângulos':' retângulos'),(N+2)+(pir?' triângulos':' retângulos')]),s:[
    `<b>O que a questão pede:</b> diga quantas faces laterais existem e qual é o formato delas.`,
    `<b>O que já sabemos:</b> as faces laterais são as paredes do sólido. A base é um ${b[1]}, com ${N} lados.`,
    `<b>A ideia:</b> percorra a borda da base com o dedo. Em cada lado começa uma parede. Assim você conta uma parede por lado.`,
    `<b>Observando o formato:</b> ${pir?'as duas pontas de cada lado se ligam ao mesmo topo. São três cantos, formando um triângulo.':'cada lado se liga ao lado correspondente da outra base. Os quatro cantos são retos, formando um retângulo.'}`,
    `<b>Conferindo:</b> ao completar a volta, você encontra ${a}.`,
    `<b>Cuidado:</b> ${pir?'a base também é uma face, mas fica no fundo.':'as duas bases fecham o sólido.'} Conte só as paredes.`
  ]};},
/* descobrir a base do prisma */
function(){var N=r.p(NS),w=r.i(0,2),v=[N+2,2*N,3*N][w],nm=['faces','vértices','arestas'][w],a=g9mai(G9_BASE[N][1]);return {q:'Um prisma tem '+v+' '+nm+' ao todo. Qual é o polígono da base?',a:a,o:g9Et(a,r.sh([N-1,N+1,N+2,N-2,N+3]).filter(function(x){return G9_BASE[x];}).concat([5,6,3,8,4]).map(function(x){return g9mai(G9_BASE[x][1]);})),s:[
    `<b>O que a questão pede:</b> identifique a figura que forma a base do prisma.`,
    `<b>O que já sabemos:</b> há ${v} ${nm}. ${['Faces são as superfícies planas.','Vértices são os cantos.','Arestas são as bordas onde duas superfícies se encontram.'][w]}`,
    `<b>A ideia:</b> ${['Reserve duas faces para as bases. Cada parede restante corresponde a um lado da base.','Os cantos se repartem igualmente entre as duas bases. Cada base tem tantos cantos quanto lados.','Separe três grupos iguais. Um contorna cada base e o terceiro liga os cantos correspondentes.'][w]}`,
    `<b>Achando os lados:</b> ${v} ${['− 2','÷ 2','÷ 3'][w]} = ${N}.`,
    `<b>Nomeando:</b> uma figura fechada com ${N} lados retos é um ${G9_BASE[N][1]}.`,
    `<b>Conferindo:</b> refaça a contagem. ${[N+' + 2',N+' × 2',N+' × 3'][w]} = ${v}.`,
    `<b>Cuidado:</b> o total descreve o sólido inteiro. Usá-lo como número de lados incluiria partes de fora da base.`
  ]};},
/* descobrir a base da pirâmide */
function(){var N=r.p(NS),w=r.i(0,2),v=[N+1,N+1,2*N][w],nm=['faces','vértices','arestas'][w],a=g9mai(G9_BASE[N][1]);return {q:'Uma pirâmide tem '+v+' '+nm+' ao todo. Qual é o polígono da base?',a:a,o:g9Et(a,r.sh([N-1,N+1,N+2,N-2,N+3]).filter(function(x){return G9_BASE[x];}).concat([5,6,3,8,4]).map(function(x){return g9mai(G9_BASE[x][1]);})),s:[
    `<b>O que a questão pede:</b> identifique a forma da base da pirâmide.`,
    `<b>O que já sabemos:</b> há ${v} ${nm}. ${['Faces são superfícies planas.','Vértices são os cantos.','Arestas são as bordas entre as faces.'][w]}`,
    `<b>A ideia:</b> ${['Desconte a base. Cada triângulo que sobra se apoia em um lado dela.','Desconte o topo. Cada canto que sobra pertence à base, que tem tantos lados quanto cantos.','Para cada lado da base existe uma ligação de um canto até a ponta. Separe esses dois grupos iguais.'][w]}`,
    `<b>Calculando:</b> ${v} ${w===2?'÷ 2':'− 1'} = ${N}.`,
    `<b>Nomeando:</b> com ${N} lados, a base é um ${G9_BASE[N][1]}.`,
    `<b>Conferindo:</b> refaça o total. ${N} ${w===2?'× 2':'+ 1'} = ${v}.`,
    `<b>Cuidado:</b> uma pirâmide tem uma base e uma ponta. Usar a regra de um prisma incluiria outra base.`
  ]};},
/* classificação pelo texto */
function(){var L=[['Um prisma tem as arestas laterais perpendiculares às bases, e a base é um polígono regular. Como ele se chama?','Prisma regular',['Prisma oblíquo','Pirâmide regular','Tetraedro regular'],'Reto + base regular = prisma regular.'],
  ['Um prisma tem as arestas laterais inclinadas em relação às bases. Como ele se chama?','Prisma oblíquo',['Prisma reto','Prisma regular','Pirâmide oblíqua'],'Aresta lateral inclinada → oblíquo. Aresta lateral a 90° → reto.'],
  ['Uma pirâmide tem base quadrada e o vértice fica exatamente acima do centro da base. Como ela se chama?','Pirâmide quadrangular regular',['Pirâmide triangular regular','Pirâmide quadrangular oblíqua','Prisma quadrangular regular'],'Base regular (quadrado) e vértice acima do centro → pirâmide regular.'],
  ['Uma pirâmide tem 4 faces, e todas são triângulos equiláteros. Como ela se chama?','Tetraedro regular',['Cubo','Pirâmide quadrangular regular','Prisma triangular regular'],'Tetra = 4. Quatro faces iguais e regulares: tetraedro regular. É uma pirâmide de base triangular.'],
  ['Um prisma tem 6 faces, e todas são quadrados. Como ele se chama?','Cubo',['Tetraedro regular','Paralelepípedo oblíquo','Pirâmide quadrangular'],'Seis faces quadradas → cubo, que é um caso especial de paralelepípedo.'],
  ['Um prisma reto tem todas as faces retangulares, inclusive as bases. Como ele se chama?','Paralelepípedo reto-retângulo',['Pirâmide quadrangular','Prisma hexagonal','Tetraedro regular'],'É a “caixa de sapato”: seis faces retangulares.'],
  ['Uma pirâmide tem o vértice fora da linha que passa pelo centro da base. Como ela se chama?','Pirâmide oblíqua',['Pirâmide reta','Pirâmide regular','Prisma oblíquo'],'Vértice “torto”, fora do centro → oblíqua.']],x=r.p(L);return {q:x[0],a:x[1],o:x[2],s:[
    `<b>O que a questão pede:</b> dê o nome do sólido descrito pelas pistas.`,
    `<b>O que já sabemos:</b> ${x[0].split('. ')[0]}.`,
    `<b>A ideia:</b> ${['As arestas são as bordas. Perpendiculares quer dizer que fazem 90° com a base. Uma base regular tem lados iguais e ângulos iguais.','As arestas são as bordas que ligam as duas bases. Compare a inclinação delas com o canto reto de uma folha.','O quadrado tem quatro lados iguais e quatro cantos retos. Isso faz dele uma base regular.','Equilátero quer dizer que os três lados são iguais. Como os triângulos compartilham lados, todos têm o mesmo tamanho.','Uma face é uma superfície plana. Imagine quatro quadrados formando as paredes e mais dois fechando o fundo e a tampa.','Imagine uma caixa de sapatos. As quatro paredes, o fundo e a tampa têm cantos de 90°, como os de uma folha.','Imagine uma linha subindo do centro da base, formando 90° com ela. Observe se a ponta da pirâmide fica nessa linha.'][L.indexOf(x)]}`,
    `<b>Classificando:</b> ${x[3]}`,
    `<b>Conferindo:</b> as pistas juntas levam a <b>${x[1]}</b>.`,
    `<b>Cuidado:</b> ${['só ser reto não garante que a base seja regular.','um prisma reto teria as bordas laterais a 90° da base.','os triângulos nas paredes não determinam o nome da base.','quatro faces não significam quatro lados na base. Uma face é a base e três são laterais.','seis faces retangulares de tamanhos diferentes não formam um cubo.','seis faces no total incluem as bases. Uma base hexagonal já exigiria seis paredes.','uma pirâmide reta teria a ponta alinhada com o centro.'][L.indexOf(x)]}`
  ]};},
/* comparar prisma e pirâmide */
function(){var N=r.p([3,4,5,6]),b=G9_BASE[N][0],w=r.i(0,1);return w?dado('Quantas arestas um prisma '+b+' tem a mais que uma pirâmide '+b+'?',N,[2*N,N+1,N-1,1],[
    `<b>O que a questão pede:</b> compare as quantidades de arestas, as bordas onde duas faces se encontram.`,
    `<b>O que já sabemos:</b> cada base tem ${N} lados. Conte as bordas da base separadas das que sobem.`,
    `<b>A ideia:</b> o prisma tem duas bases e um grupo de ligações entre elas. A pirâmide tem uma base e um grupo de ligações até a ponta. Cada grupo tem ${N} bordas.`,
    `<b>Prisma:</b> 3 × ${N} = ${3*N}.`,
    `<b>Pirâmide:</b> 2 × ${N} = ${2*N}.`,
    `<b>Diferença:</b> ${3*N} − ${2*N} = ${N} arestas.`,
    `<b>Conferindo:</b> ${2*N} + ${N} = ${3*N}.`,
    `<b>Cuidado:</b> “a mais” pede a diferença. Somar daria o total das duas figuras.`
  ])
  :dado('Somando os vértices de um prisma '+b+' e de uma pirâmide '+b+', quantos vértices são ao todo?',3*N+1,[3*N,4*N,2*N+1,3*N+2],[
    `<b>O que a questão pede:</b> some os vértices, ou cantos, dos dois sólidos.`,
    `<b>O que já sabemos:</b> cada base tem ${N} lados. Ao contornar uma delas você passa por ${N} cantos.`,
    `<b>A ideia:</b> o prisma tem duas bases iguais. A pirâmide tem só uma base e todas as paredes se encontram em um único canto a mais, o topo.`,
    `<b>Prisma:</b> 2 × ${N} = ${2*N}.`,
    `<b>Pirâmide:</b> ${N} + 1 = ${N+1}.`,
    `<b>Juntando:</b> ${2*N} + ${N+1} = ${3*N+1} vértices.`,
    `<b>Conferindo:</b> as três bases juntas dão 3 × ${N} = ${3*N}. Falta justamente o topo.`,
    `<b>Cuidado:</b> contar a ponta uma vez para cada parede repete o mesmo canto.`
  ]);},
/* arame */
function(){var c=r.f()<.5,f=function(x){return n(x)+' cm';};if(c){var a=r.i(3,15);return {q:'Quantos centímetros de arame são necessários para montar só as arestas de um cubo de aresta '+a+' cm?',a:f(12*a),o:g9Er(12*a,[6*a,8*a,4*a],f,a),s:[
    `<b>O que a questão pede:</b> calcule o comprimento de arame para montar o cubo.`,
    `<b>O que já sabemos:</b> cada aresta, a borda onde duas faces se encontram, mede ${a} cm.`,
    `<b>A ideia:</b> imagine montar primeiro o quadrado de baixo e depois o de cima. Ligue os cantos correspondentes com mais quatro pedaços. Cada borda precisa de um único pedaço.`,
    `<b>Bases:</b> 4 + 4 = 8 arestas.`,
    `<b>Com as ligações:</b> 8 + 4 = 12 arestas.`,
    `<b>Arame:</b> 12 × ${a} = ${12*a} cm.`,
    `<b>Conferindo:</b> divida pelo tamanho de um pedaço. ${12*a} ÷ ${a} = 12.`,
    `<b>Cuidado:</b> o cubo tem seis faces, mas você está montando as bordas. Usar seis pedaços deixaria metade delas faltando.`
  ]};}
  var N=r.p([3,5,6]),l=r.i(3,9),h=r.i(6,15);return {q:'Um prisma reto '+G9_BASE[N][0]+' tem todas as arestas da base com '+l+' cm e altura '+h+' cm. Quantos centímetros de arame são necessários para montar todas as arestas dele?',a:f(2*N*l+N*h),o:g9Er(2*N*l+N*h,[N*l+N*h,2*N*l+h,N*l*h],f,l),s:[
    `<b>O que a questão pede:</b> ache quanto arame forma todas as arestas, as bordas do prisma.`,
    `<b>O que já sabemos:</b> cada base tem ${N} lados de ${l} cm. Como o prisma é reto, cada ligação entre as bases mede a altura, ${h} cm.`,
    `<b>A ideia:</b> monte as duas molduras iguais e depois ligue os cantos correspondentes. Calcule o comprimento de cada grupo antes de somar.`,
    `<b>Uma base:</b> ${N} × ${l} = ${N*l} cm.`,
    `<b>Duas bases:</b> 2 × ${N*l} = ${2*N*l} cm.`,
    `<b>Ligações:</b> ${N} × ${h} = ${N*h} cm.`,
    `<b>Total:</b> ${2*N*l} + ${N*h} = ${2*N*l+N*h} cm.`,
    `<b>Conferindo:</b> retire as ligações. ${2*N*l+N*h} − ${N*h} = ${2*N*l} cm.`,
    `<b>Cuidado:</b> usar a altura só uma vez deixa os outros cantos sem ligação.`
  ]};}
]);}});

topic({id:'c28-unidades-volume',nome:'Unidades de volume e capacidade: conversões',ano:'9º ano',area:'Geometria',
tags:'capítulo 28 volume de sólidos geométricos unidades de medida de volume mm³ cm³ dm³ m³ litro mililitro capacidade conversão',
gen:function(r,i){
  var L=g9un('L'),mL=g9un('mL'),mil=function(certa,f){return g9Er(certa,r.sh([certa*10,certa/10,certa*100,certa/100,certa*1000]).filter(function(x){return rnd(x,6)>=.0001;}),f,1);};
  return mix(i,[
/* m³ → L */
function(){var x=r.p([.5,1.5,2,2.5,3,4,5,.8,1.2,7,10,12]);return {q:'Quantos litros cabem em '+g9m3(x)+'?',a:L(x*1000),o:mil(x*1000,L),s:[
    `<b>O que a questão pede:</b> descubra quantos litros cabem em ${g9m3(x)}.`,
    `<b>O que já sabemos:</b> um metro cúbico (m³) é o espaço de um cubo com um metro de lado. Um cubo de um decímetro de lado comporta um litro.`,
    `<b>A ideia:</b> em um metro cabem dez decímetros. Imagine dez cubinhos por fila, dez filas por camada e dez camadas.`,
    `<b>Uma camada:</b> 10 × 10 = 100 cubinhos.`,
    `<b>Cubo inteiro:</b> 100 × 10 = 1.000 cubinhos de um litro.`,
    `<b>Convertendo:</b> ${n(x)} × 1.000 = ${L(x*1000)}.`,
    `<b>Conferindo:</b> ${n(x*1000)} ÷ 1.000 = ${g9m3(x)}.`,
    `<b>Cuidado:</b> multiplicar por 100 conta só uma camada. Falta considerar a altura.`
  ]};},
/* um degrau */
function(){var U=['m','dm','cm','mm'],k=r.i(0,2),desce=r.f()<.5,x=desce?r.p([2,3,5,8,.5,1.2,.25,4.5,.06,12]):r.p([2000,5000,3500,700,450,12000,80,900,6000]),de=U[desce?k:k+1],pa=U[desce?k+1:k],v=desce?x*1000:x/1000,f=g9u3(pa);return {q:'Converta '+g9u3(de)(x)+' em '+pa+'³.',a:f(v),o:mil(v,f),s:[
    `<b>O que a questão pede:</b> expresse ${g9u3(de)(x)} em ${pa}³.`,
    `<b>O que já sabemos:</b> o símbolo ³ indica volume, o espaço ocupado. As unidades ${de}³ e ${pa}³ são vizinhas na sequência m³, dm³, cm³, mm³.`,
    `<b>A ideia:</b> o cubo maior comporta dez menores em cada direção. Uma camada tem 10 × 10 = 100 cubinhos. Nas dez camadas há 100 × 10 = 1.000.`,
    `<b>Escolhendo a operação:</b> a nova unidade é ${desce?'menor. Você precisa de mais cubinhos, então multiplique':'maior. Agrupe os cubinhos de mil em mil, então divida'}.`,
    `<b>Convertendo:</b> ${n(x)} ${desce?'×':'÷'} 1.000 = ${f(v)}.`,
    `<b>Conferindo:</b> faça o caminho inverso. ${n(v,6)} ${desce?'÷':'×'} 1.000 = ${g9u3(de)(x)}.`,
    `<b>Cuidado:</b> o fator 10 sozinho serve para comprimentos. Aqui há três direções.`
  ]};},
/* cm³ → L */
function(){var x=r.p([250,500,750,1500,2000,3500,4000,350,600,12000,1200,18000]);return {q:'Um recipiente tem volume interno de '+g9cm3(x)+'. Quantos litros cabem nele?',a:L(x/1000),o:mil(x/1000,L),s:[
    `<b>O que a questão pede:</b> ache a capacidade do recipiente em litros.`,
    `<b>O que já sabemos:</b> o espaço interno mede ${g9cm3(x)}. Um centímetro cúbico é um cubinho com 1 cm de lado. Ele comporta um mililitro (mL).`,
    `<b>A ideia:</b> troque os cubinhos por mililitros. Como mil mililitros enchem uma garrafa de um litro, divida por mil para contar quantas garrafas cabem no recipiente.`,
    `<b>Em mililitros:</b> ${g9cm3(x)} = ${mL(x)}.`,
    `<b>Em litros:</b> ${n(x)} ÷ 1.000 = ${L(x/1000)}.`,
    `<b>Conferindo:</b> ${n(x/1000)} × 1.000 = ${mL(x)}. Você recupera a capacidade inicial.`,
    `<b>Cuidado:</b> um cubinho de 1 cm de lado cabe numa colher. Atribuir um litro a cada cubinho exagera a capacidade.`
  ]};},
/* dois degraus */
function(){var d=r.f()<.5,x=d?r.p([1,2,3,.5,.2,.04,1.5,.006]):r.p([1000000,2000000,500000,250000,3000000,40000]),v=d?x*1e6:x/1e6,f=d?g9cm3:g9m3;return {q:'Converta '+(d?g9m3(x):g9cm3(x))+' em '+(d?'cm³':'m³')+'.',a:f(v),o:g9Er(v,[d?x*100:x/100,d?x*1000:x/1000,d?x*10000:x/10000].filter(function(z){return z>=.0001;}).concat([v*10,v/10]),f,1),s:[
    `<b>O que a questão pede:</b> passe de ${d?'metros cúbicos para centímetros cúbicos':'centímetros cúbicos para metros cúbicos'}.`,
    `<b>O que já sabemos:</b> entre m³ e cm³ existe o decímetro cúbico (dm³). Vamos fazer duas trocas de unidade.`,
    `<b>A ideia:</b> em cada troca, dez cubos menores cabem em cada direção. São 10 × 10 = 100 por camada e 100 × 10 = 1.000 no total. ${d?'Multiplique para contar cubos menores.':'Divida para agrupar em cubos maiores.'}`,
    `<b>Até dm³:</b> ${n(x)} ${d?'×':'÷'} 1.000 = ${n(d?x*1000:x/1000,6)} dm³.`,
    `<b>Até o destino:</b> ${n(d?x*1000:x/1000,6)} ${d?'×':'÷'} 1.000 = ${f(v)}.`,
    `<b>Conferindo:</b> as duas trocas juntas usam 1.000 × 1.000 = 1.000.000. ${n(v,6)} ${d?'÷':'×'} 1.000.000 = ${n(x)}.`,
    `<b>Cuidado:</b> parar depois da primeira conta deixa o resultado em dm³.`
  ]};},
/* L → m³ / dm³ / cm³ */
function(){var k=r.i(0,2),x=[r.p([500,1500,2000,8000,12000,250]),r.p([3,7.5,12,20,45]),r.p([2,.5,1.5,.25,3])][k],v=[x/1000,x,x*1000][k],f=g9u3(['m','dm','cm'][k]);return {q:L(x)+' correspondem a quantos '+['m³','dm³','cm³'][k]+'?',a:f(v),o:mil(v,f),s:[
    `<b>O que a questão pede:</b> escreva ${L(x)} em ${['m³','dm³','cm³'][k]}.`,
    `<b>O que já sabemos:</b> um litro ocupa um decímetro cúbico (dm³). Imagine um cubo com 10 cm de lado cheio de água.`,
    `<b>A ideia:</b> ${['um metro tem dez decímetros. Cabem dez desses cubos em cada direção de um metro cúbico.','o litro mede a capacidade e o decímetro cúbico mede o espaço ocupado. As duas unidades representam a mesma quantidade.','em cada direção do cubo de um litro cabem dez cubinhos de um centímetro de lado.'][k]}`,
    `<b>Comparando:</b> ${k===1?'1 L ocupa exatamente 1 dm³. Para cada litro, conte um cubo.':'10 × 10 = 100 por camada. Com dez camadas, 100 × 10 = 1.000.'}`,
    `<b>Convertendo:</b> ${n(x)} ${['÷ 1.000','× 1','× 1.000'][k]} = ${f(v)}.`,
    `<b>Conferindo:</b> ${n(v,6)} ${['× 1.000','÷ 1','÷ 1.000'][k]} = ${L(x)}.`,
    `<b>Cuidado:</b> ${['metros cúbicos são maiores que litros, então o número precisa diminuir.','dividir por mil daria metros cúbicos.','cada litro reúne muitos cubinhos. Dividir por mil inverteria a troca.'][k]}`
  ]};},
/* igualdade certa */
function(){var P=[['1 m³ = 1.000 L',['1 m³ = 100 L','1 m³ = 10 L','1 m³ = 1 L']],['1 dm³ = 1 L',['1 dm³ = 10 L','1 dm³ = 100 L','1 dm³ = 1 mL']],['1 cm³ = 1 mL',['1 cm³ = 1 L','1 cm³ = 10 mL','1 cm³ = 1.000 mL']],['1 m³ = 1.000.000 cm³',['1 m³ = 100 cm³','1 m³ = 1.000 cm³','1 m³ = 10.000 cm³']],['1 cm³ = 1.000 mm³',['1 cm³ = 10 mm³','1 cm³ = 100 mm³','1 cm³ = 10.000 mm³']]],x=r.p(P),T=r.sh([x[0]].concat(x[1]));return {q:'Qual destas igualdades está certa: '+T.slice(0,3).join('; ')+' ou '+T[3]+'?',a:x[0],o:x[1],s:[
    `<b>O que a questão pede:</b> identifique a igualdade que representa o mesmo volume dos dois lados.`,
    `<b>O que já sabemos:</b> um litro ocupa um decímetro cúbico. Um mililitro ocupa um centímetro cúbico. O símbolo ³ indica que medimos espaço em três direções.`,
    `<b>A ideia:</b> imagine cubinhos em uma caixa. Se cabem dez em cada direção, são 10 × 10 = 100 por camada e 100 × 10 = 1.000 no total.`,
    `<b>Aplicando:</b> ${['um metro cúbico contém mil cubos de um litro.','um cubo de 10 cm de lado contém 1.000 cm³. São 1.000 mL, ou seja, um litro.','divida 1.000 mL entre 1.000 cubinhos de 1 cm³. Cada um recebe 1.000 ÷ 1.000 = 1 mL.','de m³ para dm³ e depois para cm³ há duas trocas. 1.000 × 1.000 = 1.000.000.','como 1 cm tem 10 mm, cabem mil cubinhos de 1 mm de lado em 1 cm³.'][P.indexOf(x)]}`,
    `<b>Conferindo:</b> procure a opção que reproduz essa relação. <b>${x[0]}</b>.`,
    `<b>Cuidado:</b> multiplicar por dez considera uma única direção. Volume inclui comprimento, largura e altura.`
  ]};},
/* aquário */
function(){var a=10*r.i(3,8),b=10*r.i(2,4),c=10*r.i(2,5),V=a*b*c;return {q:'Um aquário tem '+a+' cm de comprimento, '+b+' cm de largura e '+c+' cm de altura. Quantos litros de água cabem nele?'+g9Caixa(a,b,c,a+' cm',b+' cm',c+' cm'),a:L(V/1000),o:mil(V/1000,L),s:[
    `<b>O que a questão pede:</b> descubra quantos litros enchem o aquário.`,
    `<b>O que já sabemos:</b> ele mede ${a} cm por ${b} cm na base e tem ${c} cm de altura.`,
    `<b>A ideia:</b> imagine cubinhos de 1 cm de lado. Multiplique as medidas do fundo para contar uma camada. Depois multiplique pela quantidade de camadas. Cada cubinho corresponde a um mililitro.`,
    `<b>Uma camada:</b> ${a} × ${b} = ${a*b} cubinhos.`,
    `<b>Todas as camadas:</b> ${a*b} × ${c} = ${g9cm3(V)}.`,
    `<b>Em litros:</b> cada litro reúne 1.000 mL. ${n(V)} ÷ 1.000 = ${L(V/1000)}.`,
    `<b>Conferindo:</b> volte aos mililitros. ${n(V/1000)} × 1.000 = ${mL(V)}.`,
    `<b>Cuidado:</b> parar no produto das três medidas deixa o resultado em centímetros cúbicos.`
  ]};},
/* copos */
function(){var c=r.p([200,250,300,500]),k=r.p([4,6,8,10,12,20]),t=c*k/1000,f=function(x){return n(x)+' copos';};return {q:'Uma jarra tem '+L(t)+' de suco. Quantos copos de '+c+' mL dá para encher?',a:f(k),o:g9Er(k,[k*2,k*10,k+2,k-2],f,1),s:[
    `<b>O que a questão pede:</b> conte quantos copos cheios a jarra rende.`,
    `<b>O que já sabemos:</b> a jarra contém ${L(t)}. Em cada copo cabem ${c} mililitros (mL).`,
    `<b>A ideia:</b> um litro tem 1.000 mililitros. Passe o suco todo para mililitros. Depois divida em grupos do tamanho de um copo, como se você servisse um de cada vez.`,
    `<b>Suco disponível:</b> ${n(t)} × 1.000 = ${mL(t*1000)}.`,
    `<b>Copos cheios:</b> ${n(t*1000)} ÷ ${c} = ${k} copos.`,
    `<b>Conferindo:</b> junte o conteúdo dos copos. ${k} × ${c} = ${mL(c*k)}, exatamente o que havia na jarra.`,
    `<b>Cuidado:</b> dividir litros diretamente por mililitros mistura unidades e faz a quantidade de copos parecer pequena demais.`
  ]};},
/* caixa-d'água e consumo */
function(){var d=r.p([250,400,500,800]),k=r.i(3,12),V=d*k/1000,f=function(x){return n(x)+' dias';};return {q:'Uma caixa-d’água cheia tem '+g9m3(V)+'. Uma família gasta '+d+' L por dia. A água dura quantos dias?',a:f(k),o:g9Er(k,[k*10,k+1,k*2,k-1],f,1),s:[
    `<b>O que a questão pede:</b> descubra por quantos dias a água vai durar.`,
    `<b>O que já sabemos:</b> a caixa tem ${g9m3(V)}. A família usa ${L(d)} por dia.`,
    `<b>A ideia:</b> um metro cúbico comporta 1.000 litros. Converta a reserva para litros para poder separá-la em porções iguais ao consumo de um dia.`,
    `<b>Reserva em litros:</b> ${n(V)} × 1.000 = ${L(V*1000)}.`,
    `<b>Dias completos:</b> ${n(V*1000)} ÷ ${d} = ${k} dias.`,
    `<b>Conferindo:</b> multiplique o consumo diário pelo número de dias. ${d} × ${k} = ${L(d*k)}, toda a reserva.`,
    `<b>Cuidado:</b> multiplicar a reserva pelo consumo diário não conta os dias. Você quer saber quantas vezes a porção diária cabe na caixa.`
  ]};},
/* maior volume */
function(){var b;for(;;){b=[[r.p([1,2,3,1.5]),'m³',1000],[100*r.i(5,29),'L',1],[100*r.i(5,29)+50,'dm³',1],[1000*r.p([90,150,400,700,900]),'cm³',.001]];var w=b.map(function(x){return x[0]*x[2];});if(new Set(w).size===4)break;}
  var S=r.sh(b),nm=S.map(function(x){return n(x[0])+' '+x[1];}),v=S.map(function(x){return x[0]*x[2];}),k=v.indexOf(Math.max.apply(0,v));return {q:'Qual é a maior quantidade: '+nm.slice(0,3).join('; ')+' ou '+nm[3]+'?',a:nm[k],o:nm.filter(function(_,j){return j!==k;}),s:[
    `<b>O que a questão pede:</b> escolha a maior quantidade de líquido.`,
    `<b>O que já sabemos:</b> as opções usam unidades diferentes. Um decímetro cúbico (dm³) equivale a um litro e um metro cúbico (m³) equivale a mil litros.`,
    `<b>A ideia:</b> escreva tudo em litros. Como cada centímetro cúbico (cm³) vale um mililitro, são necessários mil deles para completar um litro.`,
    `<b>Metros cúbicos:</b> ${n(b[0][0])} × 1.000 = ${L(w[0])}.`,
    `<b>Litros:</b> a medida já está em litros, ${L(w[1])}.`,
    `<b>Decímetros cúbicos:</b> ${n(b[2][0])} dm³ = ${L(w[2])}.`,
    `<b>Centímetros cúbicos:</b> ${n(b[3][0])} ÷ 1.000 = ${L(w[3])}.`,
    `<b>Conferindo:</b> ${L(v[k])} supera as outras três medidas. A opção correspondente é ${nm[k]}.`,
    `<b>Cuidado:</b> um número grande pode contar unidades muito pequenas. Compare só depois da conversão.`
  ]};}
]);}});

topic({id:'c28-volume-prismas',nome:'Volume do cubo, do paralelepípedo e dos prismas',ano:'9º ano',area:'Geometria',
tags:'capítulo 28 volume de sólidos geométricos volume cubo paralelepípedo prisma triangular prisma hexagonal área da base altura',
gen:function(r,i){
  var cm=g9un('cm');
  return mix(i,[
/* paralelepípedo */
function(){var a=r.i(4,12),b=r.i(2,8),c=r.i(2,10);return {q:'Calcule o volume do paralelepípedo da figura.'+g9Caixa(a,b,c,a+' cm',b+' cm',c+' cm'),a:g9cm3(a*b*c),o:g9Er(a*b*c,[a+b+c,2*(a*b+a*c+b*c),a*b+c],g9cm3,a),s:[
    `<b>O que a questão pede:</b> meça o volume, o espaço ocupado pela caixa.`,
    `<b>O que já sabemos:</b> o fundo mede ${a} cm por ${b} cm. A altura é ${c} cm.`,
    `<b>A ideia:</b> imagine encher a caixa com cubinhos de um centímetro de lado. Cada cubinho ocupa um centímetro cúbico (cm³). Multiplique comprimento e largura para contar uma camada e depois conte todas as camadas.`,
    `<b>Fundo:</b> ${a} × ${b} = ${a*b} cubinhos por camada.`,
    `<b>Volume:</b> ${a*b} × ${c} = ${g9cm3(a*b*c)}.`,
    `<b>Conferindo:</b> divida pelo número de camadas. ${a*b*c} ÷ ${c} = ${a*b} cubinhos.`,
    `<b>Cuidado:</b> somar as medidas mistura comprimentos. Para preencher a caixa, você precisa multiplicar.`
  ]};},
/* cubo */
function(){var a=r.i(2,12);return {q:'Calcule o volume do cubo da figura.'+g9Caixa(5,5,5,a+' cm',a+' cm',a+' cm'),a:g9cm3(a*a*a),o:g9Er(a*a*a,[3*a,a*a,6*a*a,12*a],g9cm3,a),s:[
    `<b>O que a questão pede:</b> calcule o volume do cubo em centímetros cúbicos (cm³).`,
    `<b>O que já sabemos:</b> a aresta é a borda entre duas faces. Todas as arestas medem ${a} cm.`,
    `<b>A ideia:</b> pense em montar o cubo com cubinhos de 1 cm de lado. Em cada direção cabe a mesma quantidade. Por isso o comprimento da aresta aparece três vezes no produto.`,
    `<b>Uma camada:</b> ${a} × ${a} = ${a*a} cubinhos.`,
    `<b>Cubo completo:</b> empilhe ${a} camadas. ${a*a} × ${a} = ${g9cm3(a**3)}.`,
    `<b>Conferindo:</b> ${a**3} ÷ ${a*a} = ${a} camadas, como pede a altura.`,
    `<b>Cuidado:</b> elevar ao quadrado conta só o fundo. Falta multiplicar pela altura.`
  ]};},
/* prisma triangular */
function(){var b=r.i(3,12),h=r.i(2,9),H=r.i(5,20);if(b*h%2)b++;var A=b*h/2;return {q:'Calcule o volume do prisma triangular da figura. A base do prisma é o triângulo da frente.'+g9PrismaTri(b+' cm',h+' cm',H+' cm'),a:g9cm3(A*H),o:g9Er(A*H,[b*h*H,A+H,b*h+H],g9cm3,H),s:[
    `<b>O que a questão pede:</b> ache o volume do prisma de base triangular.`,
    `<b>O que já sabemos:</b> o triângulo tem base ${b} cm e altura ${h} cm. Entre as duas bases do sólido há ${H} cm.`,
    `<b>A ideia:</b> dois triângulos iguais formam uma figura com área igual à base vezes a altura. Divida por dois para medir um triângulo. Depois imagine empilhar essa base até completar o prisma.`,
    `<b>Dois triângulos:</b> ${b} × ${h} = ${b*h} cm².`,
    `<b>Uma base:</b> ${b*h} ÷ 2 = ${A} cm².`,
    `<b>Volume:</b> ${A} × ${H} = ${g9cm3(A*H)}.`,
    `<b>Conferindo:</b> ${A*H} ÷ ${A} = ${H} cm.`,
    `<b>Cuidado:</b> os ${h} cm medem a altura dentro do triângulo. Na última conta use a distância entre as bases.`
  ]};},
/* área da base dada */
function(){var A=r.i(8,60),H=r.i(3,15),N=r.p(['pentagonal','hexagonal','octogonal','triangular','quadrangular']);return {q:'Um prisma '+N+' tem área da base igual a '+A+' cm² e altura '+H+' cm. Qual é o seu volume?',a:g9cm3(A*H),o:g9Er(A*H,[A+H,A*H/3,A*H/2,2*A*H],g9cm3,H),s:[
    `<b>O que a questão pede:</b> ache o volume, o espaço ocupado pelo prisma.`,
    `<b>O que já sabemos:</b> a base do prisma ${N} cobre ${A} cm² e a distância entre as duas bases é ${H} cm.`,
    `<b>A ideia:</b> imagine fatias de 1 cm de espessura, todas com o desenho da base. Cada fatia ocupa tantos centímetros cúbicos quanto o número de centímetros quadrados da base.`,
    `<b>Uma fatia:</b> ${A} × 1 = ${A} cm³.`,
    `<b>Todas as fatias:</b> ${A} × ${H} = ${g9cm3(A*H)}.`,
    `<b>Conferindo:</b> divida o volume pela altura. ${A*H} ÷ ${H} = ${A} cm², a área inicial.`,
    `<b>Cuidado:</b> a área já foi dada. Elevá-la ao quadrado contaria a base duas vezes.`
  ]};},
/* achar a altura */
function(){var a=r.i(3,12),b=r.i(2,9),c=r.i(3,15);return {q:'Uma caixa em forma de paralelepípedo tem volume de '+g9cm3(a*b*c)+'. A base mede '+a+' cm por '+b+' cm. Qual é a altura?',a:cm(c),o:g9Er(c,[a*b*c/(a+b),b*c,a*c,c+2],function(x){return n(x,1)+' cm';},1),s:[
    `<b>O que a questão pede:</b> descubra a altura da caixa.`,
    `<b>O que já sabemos:</b> o volume é ${g9cm3(a*b*c)} e a base mede ${a} cm por ${b} cm.`,
    `<b>A ideia:</b> cada camada de 1 cm de altura ocupa o mesmo volume. Divida o volume total pelo de uma camada para descobrir quantas camadas há.`,
    `<b>Área do fundo:</b> ${a} × ${b} = ${a*b} cm².`,
    `<b>Uma camada:</b> ${a*b} × 1 = ${a*b} cm³.`,
    `<b>Altura:</b> ${a*b*c} ÷ ${a*b} = ${c} camadas de 1 cm, ou ${c} cm.`,
    `<b>Conferindo:</b> ${a*b} × ${c} = ${g9cm3(a*b*c)}.`,
    `<b>Cuidado:</b> dividir por um único lado deixa uma área. Use o produto dos dois lados.`
  ]};},
/* achar a aresta do cubo */
function(){var a=r.i(2,12);return {q:'Um cubo tem volume de '+g9cm3(a*a*a)+'. Quanto mede a aresta dele?',a:cm(a),o:g9Er(a,[a*a,a+1,a-1,a+2],cm,1),s:[
    `<b>O que a questão pede:</b> ache o comprimento de uma aresta, a borda do cubo.`,
    `<b>O que já sabemos:</b> o volume é ${g9cm3(a**3)}. Comprimento, largura e altura são iguais.`,
    `<b>A ideia:</b> procure um número que, usado três vezes como fator, produza o volume. Isso se chama extrair a raiz cúbica. Teste números inteiros positivos em ordem até chegar ao volume.`,
    `<b>Comparando:</b> ${a-1} × ${a-1} = ${(a-1)**2}. Multiplicando por ${a-1}, obtemos ${(a-1)**3}, ainda pouco.`,
    `<b>Próxima tentativa:</b> ${a} × ${a} = ${a*a}.`,
    `<b>Conferindo:</b> ${a*a} × ${a} = ${a**3}. Portanto, a aresta mede ${a} cm.`,
    `<b>Cuidado:</b> o expoente 3 indica três fatores iguais. Dividir o volume por três separaria o cubo em três partes.`
  ]};},
/* prisma de base triângulo retângulo */
function(){var t=g9Terno(r,12),H=r.i(4,15),A=t[0]*t[1]/2;return {q:'A base de um prisma reto é um triângulo retângulo de lados '+t.slice().sort(function(x,y){return x-y;}).join(' cm, ').replace(/, (\d+)$/,' e $1')+' cm. A altura do prisma é '+H+' cm. Qual é o volume?',a:g9cm3(A*H),o:g9Er(A*H,[t[0]*t[1]*H,t[0]*t[2]/2*H,(t[0]+t[1]+t[2])*H],g9cm3,H),s:[
    `<b>O que a questão pede:</b> descubra o volume do prisma.`,
    `<b>O que já sabemos:</b> a base é um triângulo retângulo, com um canto de 90°. O lado maior, de ${t[2]} cm, fica em frente a esse canto e se chama hipotenusa.`,
    `<b>A ideia:</b> os outros lados, chamados catetos, formam o canto reto. Use um como base e outro como altura. O triângulo ocupa metade do retângulo formado com essas medidas.`,
    `<b>Retângulo:</b> ${t[0]} × ${t[1]} = ${t[0]*t[1]} cm².`,
    `<b>Triângulo:</b> ${t[0]*t[1]} ÷ 2 = ${A} cm².`,
    `<b>Volume:</b> multiplique pela distância entre as bases. ${A} × ${H} = ${g9cm3(A*H)}.`,
    `<b>Conferindo:</b> ${A*H} ÷ ${H} = ${A} cm².`,
    `<b>Cuidado:</b> a hipotenusa fica inclinada em relação aos catetos. Ela não mede a altura relativa a nenhum deles.`
  ]};},
/* litros */
function(){var a=r.p([2,3,4,5]),b=r.p([1,2,3]),c=r.p([.5,1,1.5,2]),V=a*b*c,f=g9un('L');return {q:'Uma piscina em forma de paralelepípedo tem '+a+' m de comprimento, '+b+' m de largura e '+n(c)+' m de profundidade. Quantos litros de água cabem nela?',a:f(V*1000),o:g9Er(V*1000,[V*100,V,V*10,V*10000],f,1000),s:[
    `<b>O que a questão pede:</b> ache a capacidade em litros.`,
    `<b>O que já sabemos:</b> as três medidas estão em metros. Cada metro cúbico, o espaço de um cubo com 1 m de lado, comporta 1.000 litros.`,
    `<b>A ideia:</b> multiplique os dois lados da base para descobrir a área do fundo. Ao multiplicar pela altura, você inclui todo o espaço acima do fundo. Só então passe para litros.`,
    `<b>Área:</b> ${a} × ${b} = ${a*b} m².`,
    `<b>Volume:</b> ${a*b} × ${n(c)} = ${g9m3(V)}.`,
    `<b>Capacidade:</b> ${n(V)} × 1.000 = ${f(V*1000)}.`,
    `<b>Conferindo:</b> ${n(V*1000)} ÷ 1.000 = ${g9m3(V)}.`,
    `<b>Cuidado:</b> dividir por mil faria o caminho de litros para metros cúbicos.`
  ]};},
/* cubinhos na caixa */
function(){var e=r.i(2,5),x=r.i(2,5),y=r.i(2,4),z=r.i(2,4),f=function(v){return n(v)+' cubos';};return {q:'Quantos cubos de aresta '+e+' cm cabem, sem sobrar espaço, numa caixa de '+x*e+' cm × '+y*e+' cm × '+z*e+' cm?',a:f(x*y*z),o:g9Er(x*y*z,[x*y*z*e,x+y+z,x*y*z*e*e],f,x),s:[
    `<b>O que a questão pede:</b> conte quantos cubinhos cabem na caixa.`,
    `<b>O que já sabemos:</b> cada cubinho ocupa ${e} cm em cada direção. As três medidas da caixa são múltiplos desse comprimento, então não sobra espaço.`,
    `<b>A ideia:</b> divida cada medida pelo lado do cubinho. Multiplique quantos cabem por fila pelo número de filas e depois pelo número de camadas.`,
    `<b>Por fila:</b> ${x*e} ÷ ${e} = ${x}.`,
    `<b>Filas:</b> ${y*e} ÷ ${e} = ${y}.`,
    `<b>Camadas:</b> ${z*e} ÷ ${e} = ${z}.`,
    `<b>Uma camada:</b> ${x} × ${y} = ${x*y} cubinhos.`,
    `<b>Caixa toda:</b> ${x*y} × ${z} = ${x*y*z} cubinhos.`,
    `<b>Conferindo:</b> ${x*y*z} ÷ ${z} = ${x*y} por camada.`,
    `<b>Cuidado:</b> somar os resultados das divisões ignora que cada camada repete todas as filas.`
  ]};},
/* nível da água */
function(){var a=10*r.i(2,5),b=10*r.i(1,4),h=r.i(2,6),V=a*b*h;return {q:'Um aquário tem base de '+a+' cm por '+b+' cm. Quando uma pedra é colocada dentro dele e fica toda coberta, o nível da água sobe '+h+' cm. Qual é o volume da pedra?',a:g9cm3(V),o:g9Er(V,[a*b,a*b+h,V/10,(a+b)*h],g9cm3,a),s:[
    `<b>O que a questão pede:</b> ache o volume da pedra, o espaço que ela ocupa.`,
    `<b>O que já sabemos:</b> a base do recipiente mede ${a} cm por ${b} cm. A água subiu ${h} cm.`,
    `<b>A ideia:</b> quando a pedra fica toda coberta, ela toma o lugar de parte da água. Essa água passa a ocupar uma camada acima do nível antigo. Basta medir a camada.`,
    `<b>Área do fundo:</b> ${a} × ${b} = ${a*b} cm².`,
    `<b>Volume deslocado:</b> multiplique pela subida da água. ${a*b} × ${h} = ${g9cm3(V)}.`,
    `<b>Conferindo:</b> ${n(V)} ÷ ${a*b} = ${h} cm de subida.`,
    `<b>Cuidado:</b> usar a altura final da água incluiria o líquido que já estava no recipiente.`
  ]};},
/* prisma hexagonal regular */
function(){var l=2*r.i(1,5),H=r.p([5,10,20]),A=3*l*l/2*1.7;return {q:'Um prisma hexagonal regular tem aresta da base de '+l+' cm e altura '+H+' cm. Qual é o volume? (use √3 = 1,7)',a:g9cm3(rnd(A*H,2)),o:g9Er(rnd(A*H,2),[A*H/6,l*l*6*H,A*H*2,A*H/3].map(function(x){return rnd(x,2);}),g9cm3,H),s:[
    `<b>O que a questão pede:</b> calcule o volume aproximado do prisma.`,
    `<b>O que já sabemos:</b> o hexágono regular tem seis lados iguais e seis ângulos iguais. Use √3 ≈ 1,7.`,
    `<b>A ideia:</b> ligue o centro aos cantos. Surgem seis triângulos equiláteros, com três lados iguais. A altura de cada um é metade do lado vezes √3. Para a área, multiplique a base pela altura e divida por dois.`,
    `<b>Altura do triângulo:</b> ${l} ÷ 2 = ${l/2}. Então ${l/2} × 1,7 = ${n(l/2*1.7)} cm.`,
    `<b>Um triângulo:</b> ${l} × ${n(l/2*1.7)} = ${n(l*l*.85)}. Metade disso é ${n(A/6)} cm².`,
    `<b>Base inteira:</b> 6 × ${n(A/6)} = ${n(A)} cm².`,
    `<b>Volume:</b> ${n(A)} × ${H} = ${g9cm3(rnd(A*H,2))}.`,
    `<b>Conferindo:</b> ${n(A*H)} ÷ ${H} = ${n(A)} cm².`,
    `<b>Cuidado:</b> usar só um triângulo dá a sexta parte do volume.`
  ]};},
/* prisma de base trapézio */
function(){var B=r.i(5,10),b=r.i(2,B-2),h=r.i(2,6),H=r.p([5,10,12,20]);if((B+b)*h%2)h++;var A=(B+b)*h/2;return {q:'A base de um prisma reto é um trapézio de bases '+B+' cm e '+b+' cm e altura '+h+' cm. A altura do prisma é '+H+' cm. Qual é o volume?',a:g9cm3(A*H),o:g9Er(A*H,[2*A*H,B*h*H,A+H],g9cm3,H),s:[
    `<b>O que a questão pede:</b> meça o volume do prisma.`,
    `<b>O que já sabemos:</b> a base é um trapézio. Seus lados paralelos medem ${B} cm e ${b} cm e estão separados por ${h} cm.`,
    `<b>A ideia:</b> junte dois trapézios iguais, um deles girado. A base da figura formada soma os lados paralelos. Multiplique pela altura e divida por dois para voltar a um trapézio.`,
    `<b>Somando:</b> ${B} + ${b} = ${B+b} cm.`,
    `<b>Duas peças:</b> ${B+b} × ${h} = ${(B+b)*h} cm².`,
    `<b>Uma base:</b> ${(B+b)*h} ÷ 2 = ${A} cm².`,
    `<b>Volume:</b> multiplique pela altura do prisma. ${A} × ${H} = ${g9cm3(A*H)}.`,
    `<b>Conferindo:</b> ${A*H} ÷ ${A} = ${H} cm.`,
    `<b>Cuidado:</b> a distância entre os lados paralelos pertence ao trapézio. A distância entre os dois trapézios pertence ao prisma.`
  ]};}
]);}});

topic({id:'c28-apotema',nome:'Polígonos regulares: apótema e área',ano:'9º ano',area:'Geometria',
tags:'capítulo 28 volume de sólidos geométricos polígono regular apótema área do hexágono triângulo equilátero quadrado semiperímetro raio ângulo central',
gen:function(r,i){
  var cm=g9un('cm'),c2=g9un('cm²'),r3=function(k){return rad(k,3)+' cm';},r32=function(k){return rad(k,3)+' cm²';};
  return mix(i,[
/* área pela fórmula */
function(){var N=r.p([5,6,8,10]),l=r.i(4,12),ap=rnd(l/2/Math.tan(Math.PI/N),1),P=N*l,A=rnd(P*ap/2,2);return {q:'Um '+G9_BASE[N][1]+' regular tem lado de '+l+' cm e apótema de aproximadamente '+cm(ap)+'. Qual é a sua área, aproximadamente?'+g9Reg(N,l+' cm',cm(ap)),a:c2(A),o:g9Er(A,[rnd(P*ap,2),rnd(l*ap/2,2),rnd(l*ap,2)],c2,l),s:[
    `<b>O que a questão pede:</b> calcule a área aproximada do ${G9_BASE[N][1]}.`,
    `<b>O que já sabemos:</b> os ${N} lados medem ${l} cm cada. O apótema vai do centro ao meio de um lado e mede cerca de ${cm(ap)}.`,
    `<b>A ideia:</b> ligue o centro a cada canto. Surgem triângulos com a mesma altura, o apótema. Para somar suas áreas, junte as bases, multiplique pela altura e divida por dois.`,
    `<b>Perímetro:</b> a volta completa mede ${N} × ${l} = ${P} cm.`,
    `<b>Dobro da área:</b> ${P} × ${n(ap)} = ${n(P*ap)} cm².`,
    `<b>Área:</b> ${n(P*ap)} ÷ 2 = ${c2(A)}.`,
    `<b>Conferindo:</b> ${n(A)} × 2 = ${n(P*ap)}.`,
    `<b>Cuidado:</b> usar só um lado no lugar do perímetro calcula a área de apenas um triângulo.`
  ]};},
/* o que é cada segmento */
function(){var N=r.p([4,5,6,8]),L=['Apótema','Raio','Lado','Diagonal'],w=r.i(0,1);return {q:'No '+(N===4?'quadrado':G9_BASE[N][1]+' regular')+' da figura, como se chama o segmento '+(w?'verde, que vai do centro até um vértice':'laranja, que vai do centro até o meio de um lado')+'?'+g9Reg(N,'',w?'':' ',w?' ':''),a:L[w],o:L.filter(function(_,j){return j!==w;}),s:[
    `<b>O que a questão pede:</b> identifique o traço ${w?'verde':'laranja'} que sai do centro.`,
    `<b>O que já sabemos:</b> a figura tem ${N} lados iguais. Um vértice é um canto, onde dois lados se encontram.`,
    `<b>A ideia:</b> siga o traço com o dedo. O nome depende de onde ele termina. O raio vai do centro a um canto. O apótema chega ao meio de um lado e forma um ângulo de 90° com ele.`,
    `<b>Localizando:</b> o traço termina ${w?'num canto':'no meio de um lado'}. Portanto, é o <b>${L[w].toLowerCase()}</b>.`,
    `<b>Conferindo:</b> ${w?'nesse ponto se encontram dois lados.':'a ponta divide o lado em duas partes iguais.'}`,
    `<b>Cuidado:</b> a diagonal liga dois cantos que não são vizinhos. O traço destacado começa no centro.`
  ]};},
/* apótema do quadrado */
function(){var l=r.i(3,20),v=r.f()<.5;return v?{q:'Qual é o apótema de um quadrado de lado '+l+' cm?',a:cm(l/2),o:g9Er(l/2,[l,l*2,l/4],cm,1),s:[
    `<b>O que a questão pede:</b> ache o apótema, a distância do centro ao meio de um lado.`,
    `<b>O que já sabemos:</b> o quadrado tem lado de ${l} cm. A distância de uma borda até a borda oposta também mede ${l} cm.`,
    `<b>A ideia:</b> imagine um traço reto ligando os meios de dois lados opostos. Ele cruza o centro do quadrado, que divide o traço em duas partes iguais.`,
    `<b>Medindo a metade:</b> cada parte é um apótema. ${l} ÷ 2 = ${cm(l/2)}.`,
    `<b>Conferindo:</b> junte as metades. ${n(l/2)} + ${n(l/2)} = ${l} cm.`,
    `<b>Cuidado:</b> dividir por quatro porque há quatro lados seria contar os lados em vez de dividir o traço.`
  ]}
  :{q:'O apótema de um quadrado mede '+l+' cm. Qual é a área desse quadrado?',a:c2(4*l*l),o:g9Er(4*l*l,[l*l,2*l*l,8*l],c2,l),s:[
    `<b>O que a questão pede:</b> calcule a área do quadrado.`,
    `<b>O que já sabemos:</b> o apótema, que vai do centro ao meio de um lado, mede ${l} cm.`,
    `<b>A ideia:</b> para atravessar o quadrado de um lado ao oposto, você percorre dois apótemas. Essa distância é igual ao lado. Multiplique o lado por ele mesmo para contar os quadradinhos de 1 cm².`,
    `<b>Recuperando o lado:</b> ${l} + ${l} = ${2*l} cm.`,
    `<b>Calculando a área:</b> ${2*l} × ${2*l} = ${c2(4*l*l)}.`,
    `<b>Conferindo:</b> ${4*l*l} ÷ ${2*l} = ${2*l} cm. Os dois lados são iguais.`,
    `<b>Cuidado:</b> usar o apótema como lado reduz as duas medidas à metade e dá só um quarto da área.`
  ]};},
/* apótema do hexágono */
function(){var l=2*r.i(1,10);return {q:'Qual é o apótema de um hexágono regular de lado '+l+' cm?'+g9Reg(6,l+' cm','a','',1),a:r3(l/2),o:g9Et(r3(l/2),[r3(l),cm(l/2),r3(l/2+1),r3(l*2)]),s:[
    `<b>O que a questão pede:</b> meça o apótema, do centro até o meio de um lado.`,
    `<b>O que já sabemos:</b> ligando o centro aos seis cantos, você forma seis triângulos equiláteros, cada um com três lados de ${l} cm.`,
    `<b>A ideia:</b> o apótema é a altura de um desses triângulos. Ela corta a base ao meio e forma um canto reto. Por Pitágoras, tire do quadrado do lado o quadrado da meia base para achar a altura ao quadrado.`,
    `<b>Meia base:</b> ${l} ÷ 2 = ${l/2} cm.`,
    `<b>Altura ao quadrado:</b> ${l}² − ${l/2}² = ${l*l} − ${l*l/4} = ${3*l*l/4}.`,
    `<b>Extraindo a raiz:</b> ${3*l*l/4} = ${l*l/4} × 3. A raiz de ${l*l/4} é ${l/2}, então o apótema mede ${r3(l/2)}.`,
    `<b>Conferindo:</b> ${l*l/4} + ${3*l*l/4} = ${l*l}.`,
    `<b>Cuidado:</b> a metade da base fica na borda. O apótema fica dentro do hexágono.`
  ]};},
/* área do hexágono, exata */
function(){var l=2*r.i(1,8),k=3*l*l/2;return {q:'Qual é a área de um hexágono regular de lado '+l+' cm? Deixe a resposta com √3.',a:r32(k),o:g9Et(r32(k),[r32(l*l/4),r32(6*l*l),r32(k*2),c2(k)]),s:[
    `<b>O que a questão pede:</b> ache a área do hexágono mantendo √3 no resultado.`,
    `<b>O que já sabemos:</b> os seis lados medem ${l} cm. Ligue o centro aos cantos para formar seis triângulos com três lados iguais.`,
    `<b>A ideia:</b> a altura de cada triângulo equilátero é metade do lado vezes √3. Para obter a área, multiplique a base pela altura e divida por dois.`,
    `<b>Altura:</b> ${l} ÷ 2 = ${l/2}. A altura mede ${r3(l/2)}.`,
    `<b>Um triângulo:</b> ${l} × ${l/2} = ${l*l/2}. Divida por dois mantendo a raiz: ${l*l/2} ÷ 2 = ${l*l/4}. A área é ${r32(l*l/4)}.`,
    `<b>Seis peças:</b> 6 × ${l*l/4} = ${k}. Área total: ${r32(k)}.`,
    `<b>Conferindo:</b> ${k} ÷ 6 = ${l*l/4}.`,
    `<b>Cuidado:</b> somar seis áreas iguais multiplica o número que acompanha √3. A raiz continua a mesma.`
  ]};},
/* área do triângulo equilátero */
function(){var l=2*r.i(1,10),k=l*l/4;return {q:'Qual é a área de um triângulo equilátero de lado '+l+' cm? Deixe a resposta com √3.',a:r32(k),o:g9Et(r32(k),[r32(k*2),r32(l*l),r32(l/2),c2(k)]),s:[
    `<b>O que a questão pede:</b> meça a área mantendo √3.`,
    `<b>O que já sabemos:</b> um triângulo equilátero tem três lados iguais. Cada um mede ${l} cm.`,
    `<b>A ideia:</b> a altura divide a base ao meio e forma dois triângulos com um ângulo reto. Por Pitágoras, essa altura vale metade do lado vezes √3. A área é base vezes altura dividida por dois.`,
    `<b>Meia base:</b> ${l} ÷ 2 = ${l/2} cm. A altura mede ${r3(l/2)}.`,
    `<b>Base vezes altura:</b> ${l} × ${l/2} = ${2*k}. Assim, o produto vale ${r32(2*k)}.`,
    `<b>Área:</b> ${2*k} ÷ 2 = ${k}. Mantendo a raiz, temos ${r32(k)}.`,
    `<b>Conferindo:</b> duas cópias dão ${k} × 2 = ${2*k} como fator de √3.`,
    `<b>Cuidado:</b> parar antes de dividir por dois dá o dobro da área.`
  ]};},
/* apótema do triângulo equilátero */
function(){var k=r.i(1,8),l=6*k;return {q:'Qual é o apótema de um triângulo equilátero de lado '+l+' cm?',a:r3(k),o:g9Et(r3(k),[r3(3*k),r3(2*k),cm(3*k),r3(k+1)]),s:[
    `<b>O que a questão pede:</b> ache o apótema, a distância do centro até o meio de um lado.`,
    `<b>O que já sabemos:</b> o triângulo é equilátero, com três lados de ${l} cm.`,
    `<b>A ideia:</b> a altura liga um canto ao meio do lado oposto. Nesse triângulo ela mede metade do lado vezes √3. Divida a altura em três partes iguais. Do canto ao centro são duas partes. Do centro à base sobra uma.`,
    `<b>Altura:</b> ${l} ÷ 2 = ${3*k}. A altura mede ${r3(3*k)}.`,
    `<b>Apótema:</b> divida o fator da raiz por três. ${3*k} ÷ 3 = ${k}. Resultado: ${r3(k)}.`,
    `<b>Conferindo:</b> três vezes o apótema recuperam a altura, pois 3 × ${k} = ${3*k}.`,
    `<b>Cuidado:</b> a distância até o canto é o dobro do apótema.`
  ]};},
/* hexágono com valor aproximado */
function(){var l=2*r.i(1,6),A=rnd(3*l*l/2*1.7,2);return {q:'Um piso tem a forma de um hexágono regular de lado '+l+' cm. Qual é a área dele? (use √3 = 1,7)'+g9Reg(6,l+' cm','','',1),a:c2(A),o:g9Er(A,[rnd(A/6,2),6*l*l,rnd(A*2,2),rnd(A/2,2)],c2,l),s:[
    `<b>O que a questão pede:</b> ache a área aproximada do piso.`,
    `<b>O que já sabemos:</b> o hexágono regular tem seis lados iguais de ${l} cm. Use 1,7 no lugar de √3.`,
    `<b>A ideia:</b> ligue o centro aos cantos. Você obtém seis triângulos de lados iguais. A altura de cada um vale metade do lado vezes √3. A área de cada peça é base vezes altura dividida por dois.`,
    `<b>Altura:</b> ${l} ÷ 2 = ${l/2}. Então ${l/2} × 1,7 = ${n(l*.85)} cm.`,
    `<b>Uma peça:</b> ${l} × ${n(l*.85)} = ${n(l*l*.85)}. Agora ${n(l*l*.85)} ÷ 2 = ${c2(A/6)}.`,
    `<b>Piso completo:</b> 6 × ${n(A/6)} = ${c2(A)}.`,
    `<b>Conferindo:</b> ${n(A)} ÷ 6 = ${c2(A/6)}.`,
    `<b>Cuidado:</b> usar apenas a área de uma peça deixa cinco partes do piso de fora.`
  ]};},
/* ângulo central */
function(){var N=r.p([3,4,5,6,8,9,10,12]),v=360/N,nm={3:'triângulo',4:'quadrado',5:'pentágono',6:'hexágono',8:'octógono',9:'eneágono',10:'decágono',12:'dodecágono'}[N];return {q:'Ligando o centro de um '+nm+(N===3?' equilátero':N===4?'':' regular')+' a todos os vértices, formam-se triângulos iguais. Quanto mede o ângulo de cada triângulo no centro?',a:grau(v),o:g9Er(v,[180-v,180/N,v+10,v*2],grau,5),s:[
    `<b>O que a questão pede:</b> ache o ângulo central, a abertura no centro entre dois cantos vizinhos.`,
    `<b>O que já sabemos:</b> o ${nm} tem ${N} vértices, ou cantos. Os traços que saem do centro dividem a figura em ${N} triângulos iguais.`,
    `<b>A ideia:</b> imagine girar um ponteiro no centro até voltar ao início. Uma volta completa tem 360°. Como as aberturas são iguais, distribua esses graus igualmente entre os triângulos.`,
    `<b>Dividindo a volta:</b> 360° ÷ ${N} = ${grau(v)}.`,
    `<b>Conferindo:</b> junte as aberturas. ${N} × ${v}° = 360°.`,
    `<b>Cuidado:</b> 180° é meia volta. Os triângulos ocupam a volta inteira ao redor do centro.`
  ]};},
/* raio do hexágono */
function(){var l=r.i(3,25),p=r.f()<.5,f=cm;return p?{q:'Um hexágono regular está dentro de uma circunferência de raio '+l+' cm, com os vértices sobre ela. Qual é o perímetro do hexágono?',a:f(6*l),o:g9Er(6*l,[3*l,12*l,l*l],f,l),s:[
    `<b>O que a questão pede:</b> meça o perímetro, uma volta pelos seis lados do hexágono.`,
    `<b>O que já sabemos:</b> o raio vai do centro até um canto e mede ${l} cm.`,
    `<b>A ideia:</b> ligue o centro aos cantos. Cada abertura central mede 360° ÷ 6 = 60°. Os dois raios são iguais, então os outros dois ângulos também são iguais. Cada um mede (180° − 60°) ÷ 2 = 120° ÷ 2 = 60°. Assim, os três lados são iguais.`,
    `<b>Medindo o lado:</b> cada lado mede ${l} cm, como o raio.`,
    `<b>Somando a volta:</b> 6 × ${l} = ${cm(6*l)}.`,
    `<b>Conferindo:</b> ${6*l} ÷ 6 = ${cm(l)}.`,
    `<b>Cuidado:</b> usar o diâmetro, que atravessa o centro de uma borda à outra, dobraria a medida.`
  ]}
  :{q:'Um hexágono regular tem perímetro de '+6*l+' cm. Quanto mede o raio da circunferência que passa pelos seus vértices?',a:f(l),o:g9Er(l,[2*l,3*l,l/2],f,1),s:[
    `<b>O que a questão pede:</b> ache o raio, a distância do centro a um canto do hexágono.`,
    `<b>O que já sabemos:</b> o perímetro é a soma dos seis lados iguais e vale ${6*l} cm.`,
    `<b>A ideia:</b> ligue cada canto ao centro. Cada um dos seis triângulos tem dois raios iguais e um ângulo central de 360° ÷ 6 = 60°. Sobram 180° − 60° = 120° para dois ângulos iguais. Cada um mede 120° ÷ 2 = 60°. Portanto, os três lados são iguais.`,
    `<b>Medindo o lado:</b> ${6*l} ÷ 6 = ${cm(l)}. Esse também é o raio.`,
    `<b>Conferindo:</b> 6 × ${l} = ${6*l} cm, a volta completa.`,
    `<b>Cuidado:</b> o raio termina no centro. A distância entre cantos opostos é o dobro dele.`
  ]};},
/* achar o apótema pela área */
function(){var N=r.p([5,6,8]),l=2*r.i(2,6),ap=r.i(3,12),P=N*l,A=P*ap/2;return {q:'Um polígono regular tem perímetro de '+P+' cm e área de '+c2(A)+'. Quanto mede o apótema?',a:cm(ap),o:g9Er(ap,[ap/2,ap*2,ap+1,ap-1],cm,1),s:[
    `<b>O que a questão pede:</b> ache o apótema, a distância do centro ao meio de um lado.`,
    `<b>O que já sabemos:</b> a volta completa, chamada perímetro, mede ${P} cm. A área é ${c2(A)}.`,
    `<b>A ideia:</b> ligue o centro aos cantos. Os triângulos formados têm altura igual ao apótema e suas bases somam o perímetro. Por isso a área é perímetro vezes apótema dividido por dois. Desfaça essas operações na ordem inversa.`,
    `<b>Dobrando a área:</b> 2 × ${n(A)} = ${n(2*A)} cm².`,
    `<b>Dividindo pelo perímetro:</b> ${n(2*A)} ÷ ${P} = ${cm(ap)}.`,
    `<b>Conferindo:</b> ${P} × ${ap} = ${2*A}. Depois ${2*A} ÷ 2 = ${c2(A)}.`,
    `<b>Cuidado:</b> dividir a área diretamente pelo perímetro dá metade da medida procurada.`
  ]};}
]);}});

topic({id:'c28-cilindro-cone-piramide',nome:'Volume do cilindro, do cone e da pirâmide',ano:'9º ano',area:'Geometria',
tags:'capítulo 28 volume de sólidos geométricos volume cilindro cone pirâmide um terço raio diâmetro geratriz apótema da pirâmide pi',
gen:function(r,i){
  var cm=g9un('cm'),pc=function(k){return n(k)+'π cm³';},v2=function(x){return rnd(x,2);};
  /* raio e altura com r²·h divisível por 3 */
  var rh3=function(a,b){var x,h;do{x=r.i(2,a);h=r.i(3,b);}while(x*x*h%3);return [x,h];};
  return mix(i,[
/* cilindro */
function(){var x=r.i(2,8),h=r.i(4,15),V=v2(3.14*x*x*h);return {q:'Calcule o volume do cilindro da figura. (use π = 3,14)'+g9Cil(x,h,x+' cm',h+' cm'),a:g9cm3(V),o:g9Er(V,[v2(2*3.14*x*h),v2(V/3),v2(3.14*4*x*x*h)],g9cm3,10),s:[
    `<b>O que a questão pede:</b> meça o volume do cilindro, o espaço que ele ocupa.`,
    `<b>O que já sabemos:</b> o raio, do centro à borda da base, mede ${x} cm. A altura é ${h} cm.`,
    `<b>A ideia:</b> imagine empilhar círculos iguais. A área de cada círculo é π vezes o quadrado do raio. Use 3,14 para π e multiplique a área pela altura para incluir todas as camadas.`,
    `<b>Raio ao quadrado:</b> ${x} × ${x} = ${x*x}.`,
    `<b>Área da base:</b> 3,14 × ${x*x} = ${n(3.14*x*x)} cm².`,
    `<b>Volume:</b> ${n(3.14*x*x)} × ${h} = ${g9cm3(V)}.`,
    `<b>Conferindo:</b> ${n(V)} ÷ ${h} = ${n(3.14*x*x)} cm².`,
    `<b>Cuidado:</b> multiplicar o raio por dois dá o diâmetro. Para a área, multiplique o raio por ele mesmo.`
  ]};},
/* cone */
function(){var z=rh3(8,15),x=z[0],h=z[1],V=v2(3.14*x*x*h/3);return {q:'Calcule o volume do cone da figura. (use π = 3,14)'+g9Cone(x,h,x+' cm',h+' cm'),a:g9cm3(V),o:g9Er(V,[v2(V*3),v2(3.14*x*h/3),v2(V*3/2)],g9cm3,10),s:[
    `<b>O que a questão pede:</b> calcule o volume do cone.`,
    `<b>O que já sabemos:</b> o raio vai do centro até a borda da base e mede ${x} cm. A altura é ${h} cm.`,
    `<b>A ideia:</b> imagine um cilindro com a mesma base e altura. O cone ocupa um terço desse volume. Primeiro multiplique a área do círculo pela altura. Depois divida por três.`,
    `<b>Raio ao quadrado:</b> ${x} × ${x} = ${x*x}.`,
    `<b>Área da base:</b> use 3,14 para π. 3,14 × ${x*x} = ${n(3.14*x*x)} cm².`,
    `<b>Cilindro:</b> ${n(3.14*x*x)} × ${h} = ${n(3*V)} cm³.`,
    `<b>Cone:</b> ${n(3*V)} ÷ 3 = ${g9cm3(V)}.`,
    `<b>Conferindo:</b> 3 × ${n(V)} = ${n(3*V)} cm³.`,
    `<b>Cuidado:</b> parar antes da divisão dá o volume do cilindro, que mantém a mesma largura até o alto.`
  ]};},
/* pirâmide de base quadrada */
function(){var z=rh3(12,15),l=z[0],h=z[1],V=l*l*h/3;return {q:'Calcule o volume da pirâmide de base quadrada da figura.'+g9Pir(l+' cm',h+' cm'),a:g9cm3(V),o:g9Er(V,[V*3,V*3/2,4*l*h/3],g9cm3,l),s:[
    `<b>O que a questão pede:</b> ache o volume da pirâmide.`,
    `<b>O que já sabemos:</b> o fundo é um quadrado de lado ${l} cm. A altura até a ponta é ${h} cm.`,
    `<b>A ideia:</b> imagine uma caixa com a mesma base e altura. A caixa mantém a largura até o topo. A pirâmide afunila e ocupa exatamente um terço do volume dessa caixa.`,
    `<b>Área do fundo:</b> ${l} × ${l} = ${l*l} cm².`,
    `<b>Caixa:</b> ${l*l} × ${h} = ${l*l*h} cm³.`,
    `<b>Pirâmide:</b> ${l*l*h} ÷ 3 = ${g9cm3(V)}.`,
    `<b>Conferindo:</b> 3 × ${V} = ${3*V} cm³, o volume da caixa.`,
    `<b>Cuidado:</b> o fundo é quadrado. Dividir sua área por dois serviria para uma base triangular.`
  ]};},
/* cilindro em função de π, com diâmetro */
function(){var x=r.i(2,10),h=r.i(3,15),k=x*x*h;return {q:'Um cilindro tem diâmetro da base de '+2*x+' cm e altura '+h+' cm. Qual é o volume? Deixe em função de π.'+g9Cil(x,h,2*x+' cm',h+' cm',1),a:pc(k),o:g9Er(k,[4*k,2*x*h,x*h],pc,x),s:[
    `<b>O que a questão pede:</b> calcule o volume do cilindro mantendo π na resposta.`,
    `<b>O que já sabemos:</b> o diâmetro de ${2*x} cm atravessa o centro da base e equivale a dois raios. A altura mede ${h} cm.`,
    `<b>A ideia:</b> um raio vai do centro até a borda. A área da base é π vezes o raio ao quadrado. Multiplique pela altura para contar todas as camadas do cilindro.`,
    `<b>Raio:</b> ${2*x} ÷ 2 = ${x} cm.`,
    `<b>Base:</b> ${x} × ${x} = ${x*x}. A área é ${x*x}π cm².`,
    `<b>Volume:</b> ${x*x} × ${h} = ${k}. Mantendo π, temos ${pc(k)}.`,
    `<b>Conferindo:</b> ${k} ÷ ${h} = ${x*x}, o fator que acompanha π na área.`,
    `<b>Cuidado:</b> usar o diâmetro como raio dobra a medida antes de elevá-la ao quadrado e quadruplica o volume.`
  ]};},
/* cone com geratriz */
function(){var t=r.p([[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[9,12,15],[12,9,15]]),k=t[0]*t[0]*t[1]/3;return {q:'Um cone tem raio da base '+t[0]+' cm e geratriz '+t[2]+' cm. Qual é o volume? Deixe em função de π.'+g9Cone(t[0],t[1],t[0]+' cm','h',t[2]+' cm'),a:pc(k),o:g9Er(k,[t[0]*t[0]*t[2]/3,3*k,t[0]*t[1]],function(x){return n(x,1)+'π cm³';},t[0]),s:[
    `<b>O que a questão pede:</b> ache o volume do cone mantendo π.`,
    `<b>O que já sabemos:</b> a geratriz, traço inclinado da ponta à borda, mede ${t[2]} cm. O raio, do centro à borda, mede ${t[0]} cm.`,
    `<b>A ideia:</b> o raio e a altura formam um canto reto. Por Pitágoras, o quadrado da geratriz é a soma dos quadrados dessas medidas. Depois use um terço do volume do cilindro de mesma base e altura.`,
    `<b>Altura ao quadrado:</b> ${t[2]}² − ${t[0]}² = ${t[2]**2} − ${t[0]**2} = ${t[1]**2}.`,
    `<b>Altura:</b> a raiz é ${t[1]} cm, pois ${t[1]} × ${t[1]} = ${t[1]**2}.`,
    `<b>Cilindro:</b> a base mede π vezes o raio ao quadrado. ${t[0]**2} × ${t[1]} = ${3*k}. O volume é ${pc(3*k)}.`,
    `<b>Cone:</b> ${3*k} ÷ 3 = ${k}. Resultado: ${pc(k)}.`,
    `<b>Conferindo:</b> ${t[0]**2} + ${t[1]**2} = ${t[2]**2}.`,
    `<b>Cuidado:</b> usar a geratriz como altura aumenta o volume.`
  ]};},
/* pirâmide: base retangular */
function(){var a,b,h;do{a=r.i(3,12);b=r.i(2,10);h=r.i(3,15);}while(a*b*h%3||a===b);var V=a*b*h/3;return {q:'Uma pirâmide tem base retangular de '+a+' cm por '+b+' cm e altura '+h+' cm. Qual é o seu volume?',a:g9cm3(V),o:g9Er(V,[V*3,V*3/2,(a+b)*h],g9cm3,a),s:[
    `<b>O que a questão pede:</b> calcule o volume da pirâmide.`,
    `<b>O que já sabemos:</b> a base é um retângulo de ${a} cm por ${b} cm. A ponta fica ${h} cm acima da base.`,
    `<b>A ideia:</b> multiplique os dois lados do fundo para medir a área. Se você empilhasse camadas iguais até o topo, teria uma caixa. A pirâmide de mesma base e altura ocupa um terço dessa caixa.`,
    `<b>Fundo:</b> ${a} × ${b} = ${a*b} cm².`,
    `<b>Caixa:</b> ${a*b} × ${h} = ${a*b*h} cm³.`,
    `<b>Pirâmide:</b> ${a*b*h} ÷ 3 = ${g9cm3(V)}.`,
    `<b>Conferindo:</b> triplique o resultado. ${V} × 3 = ${3*V} cm³.`,
    `<b>Cuidado:</b> a divisão por três vem do formato da pirâmide e vale também quando o fundo tem lados diferentes.`
  ]};},
/* cone × cilindro, pirâmide × prisma */
function(){var V=30*r.i(1,20)/r.p([1,2]),c=r.f()<.5,ida=r.f()<.5,A=c?'cilindro':'prisma',B=c?'cone':'pirâmide',um=c?'Um cone':'Uma pirâmide';return ida?{q:'Um '+A+' tem volume de '+g9cm3(3*V)+'. '+um+' tem a mesma base e a mesma altura desse '+A+'. Qual é o volume '+(c?'do cone':'da pirâmide')+'?',a:g9cm3(V),o:g9Er(V,[3*V,V*3/2,V*9],g9cm3,V),s:[
    `<b>O que a questão pede:</b> encontre o volume ${c?'do cone':'da pirâmide'}.`,
    `<b>O que já sabemos:</b> o ${A} ocupa ${g9cm3(3*V)}. Os dois sólidos têm bases iguais e a mesma altura.`,
    `<b>A ideia:</b> imagine encher o ${A} com água usando ${c?'o cone':'a pirâmide'} como recipiente. São necessárias três porções iguais. Por isso cada porção corresponde a um terço do total.`,
    `<b>Separando as porções:</b> divida o volume conhecido em três partes. ${3*V} ÷ 3 = ${g9cm3(V)}.`,
    `<b>Conferindo:</b> junte as três porções. ${V} + ${V} = ${2*V}. Mais uma dá ${2*V} + ${V} = ${3*V} cm³.`,
    `<b>Cuidado:</b> a base é igual, mas um sólido afunila até uma ponta. Os volumes são diferentes.`
  ]}
  :{q:um+' tem volume de '+g9cm3(V)+'. Um '+A+' tem a mesma base e a mesma altura. Qual é o volume do '+A+'?',a:g9cm3(3*V),o:g9Er(3*V,[V/3,V*2,V],g9cm3,V),s:[
    `<b>O que a questão pede:</b> encontre o volume do ${A}.`,
    `<b>O que já sabemos:</b> ${um} ocupa ${g9cm3(V)}. O ${A} tem a mesma base e altura.`,
    `<b>A ideia:</b> ${c?'o cone':'a pirâmide'} ocupa um terço do volume do ${A}. Imagine despejar três porções iguais de água para encher o recipiente maior. Você já conhece o tamanho de uma porção.`,
    `<b>Juntando as porções:</b> multiplique por três para recuperar o total. 3 × ${V} = ${g9cm3(3*V)}.`,
    `<b>Conferindo:</b> divida o total em três partes. ${3*V} ÷ 3 = ${V} cm³, o volume informado.`,
    `<b>Cuidado:</b> dividir o valor inicial por três diminuiria uma porção que já era a terça parte.`
  ]};},
/* achar a altura do cilindro */
function(){var x=r.i(2,8),h=r.i(3,15),k=x*x*h;return {q:'Um cilindro tem volume de '+pc(k)+' e raio da base '+x+' cm. Qual é a altura?',a:cm(h),o:g9Er(h,[x*h,h+2,h-1,3*h],cm,1),s:[
    `<b>O que a questão pede:</b> encontre a altura do cilindro.`,
    `<b>O que já sabemos:</b> o volume é ${pc(k)} e o raio, do centro até a borda do círculo, mede ${x} cm.`,
    `<b>A ideia:</b> a área da base é π vezes o raio ao quadrado. O volume é essa área vezes a altura. Para desfazer a multiplicação, divida o volume pela área.`,
    `<b>Base:</b> ${x} × ${x} = ${x*x}. A área é ${x*x}π cm².`,
    `<b>Simplificando:</b> π aparece multiplicando os dois números. Dividir ambos por π deixa ${k} ÷ ${x*x}.`,
    `<b>Altura:</b> ${k} ÷ ${x*x} = ${h} cm.`,
    `<b>Conferindo:</b> ${x*x} × ${h} = ${k}. Com π, recuperamos ${pc(k)}.`,
    `<b>Cuidado:</b> dividir apenas pelo raio deixa de considerar a área inteira do círculo.`
  ]};},
/* achar a altura da pirâmide */
function(){var A=3*r.i(3,25),h=r.i(3,15),V=A*h/3;return {q:'Uma pirâmide tem volume de '+g9cm3(V)+' e área da base de '+A+' cm². Qual é a altura?',a:cm(h),o:g9Er(h,[h/3,3*h,h+1,h-1],function(x){return n(x,1)+' cm';},1),s:[
    `<b>O que a questão pede:</b> ache a altura da pirâmide.`,
    `<b>O que já sabemos:</b> o volume é ${g9cm3(V)} e a base cobre ${A} cm².`,
    `<b>A ideia:</b> uma pirâmide ocupa um terço do volume de um prisma de mesma base e altura. Imagine completar esse prisma. Ao triplicar o volume, você recupera o produto da área pela altura.`,
    `<b>Prisma:</b> 3 × ${V} = ${3*V} cm³.`,
    `<b>Altura:</b> divida pela área da base. ${3*V} ÷ ${A} = ${h} cm.`,
    `<b>Conferindo:</b> refaça o cálculo da pirâmide. ${A} × ${h} = ${3*V}. Depois ${3*V} ÷ 3 = ${V} cm³.`,
    `<b>Cuidado:</b> dividir o volume inicial diretamente pela área dá só um terço da altura.`
  ]};},
/* pirâmide com apótema */
function(){var t=r.p([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[12,9,15],[8,15,17]]),l=2*t[0],V=l*l*t[1]/3;return {q:'Uma pirâmide regular de base quadrada tem lado da base '+l+' cm. A altura de cada face lateral (o apótema da pirâmide) mede '+t[2]+' cm. Qual é o volume?'+g9Pir(l+' cm','h',t[2]+' cm'),a:g9cm3(V),o:g9Er(V,[l*l*t[2]/3,3*V,V/2].map(v2),g9cm3,l),s:[
    `<b>O que a questão pede:</b> calcule o volume da pirâmide.`,
    `<b>O que já sabemos:</b> o apótema de ${t[2]} cm vai do topo ao meio de um lado da base, pela face inclinada. A base é quadrada.`,
    `<b>A ideia:</b> no triângulo laranja, a altura e a metade do lado formam um canto reto. Pelo teorema de Pitágoras, subtraia seus termos conhecidos para descobrir a altura. A pirâmide ocupa um terço da caixa de mesma base e altura.`,
    `<b>Meio lado:</b> ${l} ÷ 2 = ${t[0]} cm.`,
    `<b>Altura ao quadrado:</b> ${t[2]}² − ${t[0]}² = ${t[2]**2} − ${t[0]**2} = ${t[1]**2}. A raiz dá ${t[1]} cm.`,
    `<b>Área da base:</b> ${l} × ${l} = ${l*l} cm².`,
    `<b>Caixa:</b> ${l*l} × ${t[1]} = ${3*V} cm³.`,
    `<b>Pirâmide:</b> ${3*V} ÷ 3 = ${g9cm3(V)}.`,
    `<b>Conferindo:</b> ${t[1]**2} + ${t[0]**2} = ${t[2]**2}.`,
    `<b>Cuidado:</b> o apótema é mais longo que a altura vertical.`
  ]};},
/* pirâmide de base triangular */
function(){var b,hb,H;do{b=r.i(3,12);hb=r.i(2,10);H=r.i(3,15);}while(b*hb*H%6||b*hb%2);var A=b*hb/2,V=A*H/3;return {q:'A base de uma pirâmide é um triângulo de base '+b+' cm e altura '+hb+' cm. A altura da pirâmide é '+H+' cm. Qual é o volume?',a:g9cm3(V),o:g9Er(V,[A*H,b*hb*H/3,b*hb*H],g9cm3,2),s:[
    `<b>O que a questão pede:</b> calcule o volume da pirâmide.`,
    `<b>O que já sabemos:</b> a base triangular tem lado de ${b} cm e altura de ${hb} cm em relação a esse lado. A altura da pirâmide é ${H} cm.`,
    `<b>A ideia:</b> primeiro calcule a área do triângulo, metade da área de um retângulo de mesma base e altura. Depois use um terço do volume do prisma de base triangular com a altura da pirâmide.`,
    `<b>Retângulo:</b> ${b} × ${hb} = ${b*hb} cm².`,
    `<b>Triângulo:</b> ${b*hb} ÷ 2 = ${A} cm².`,
    `<b>Prisma:</b> ${A} × ${H} = ${A*H} cm³.`,
    `<b>Pirâmide:</b> ${A*H} ÷ 3 = ${g9cm3(V)}.`,
    `<b>Conferindo:</b> ${V} × 3 = ${A*H} cm³.`,
    `<b>Cuidado:</b> as duas divisões têm funções diferentes. A primeira mede a base e a segunda leva em conta a ponta.`
  ]};},
/* capacidade do cilindro em litros */
function(){var R_=r.p([10,20,30,50]),h=r.p([10,20,30,40,50,100]),V=3.14*R_*R_*h/1000,f=function(x){return n(rnd(x,3))+' L';};return {q:'Um balde cilíndrico tem raio de '+R_+' cm e altura de '+h+' cm. Quantos litros cabem nele? (use π = 3,14)',a:f(V),o:g9Er(V,[V*10,V/10,V*100],f,1),s:[
    `<b>O que a questão pede:</b> descubra quantos litros enchem o balde.`,
    `<b>O que já sabemos:</b> o raio, do centro à borda, mede ${R_} cm. A altura é ${h} cm.`,
    `<b>A ideia:</b> a área do círculo é π vezes o quadrado do raio. Use 3,14 para π e multiplique a área pela altura. Cada litro corresponde a 1.000 centímetros cúbicos.`,
    `<b>Raio ao quadrado:</b> ${R_} × ${R_} = ${R_*R_}.`,
    `<b>Base:</b> 3,14 × ${R_*R_} = ${n(3.14*R_*R_)} cm².`,
    `<b>Volume:</b> ${n(3.14*R_*R_)} × ${h} = ${n(V*1000)} cm³.`,
    `<b>Litros:</b> ${n(V*1000)} ÷ 1.000 = ${f(V)}.`,
    `<b>Conferindo:</b> ${n(V)} × 1.000 = ${n(V*1000)} cm³.`,
    `<b>Cuidado:</b> um centímetro cúbico corresponde a um mililitro. Parar antes da conversão daria mililitros.`
  ]};},
/* silo: cilindro + cone */
function(){var x=r.i(2,6),h=r.i(4,10),c=3*r.i(1,3),a=x*x*h,b=x*x*c/3,f=function(k){return n(k)+'π m³';};return {q:'Um silo é formado por um cilindro de raio '+x+' m e altura '+h+' m, com um cone em cima, de mesmo raio e altura '+c+' m. Qual é o volume total? Deixe em função de π.',a:f(a+b),o:g9Er(a+b,[a+3*b,a,a-b],f,x),s:[
    `<b>O que a questão pede:</b> some os volumes das duas partes do silo, mantendo π.`,
    `<b>O que já sabemos:</b> a parte cilíndrica mede ${h} m de altura e a parte cônica, ${c} m. O raio comum, do centro à borda, mede ${x} m.`,
    `<b>A ideia:</b> a área do círculo é π vezes o raio ao quadrado. No cilindro, multiplique pela altura. O cone ocupa um terço de um cilindro com a altura do cone.`,
    `<b>Base:</b> ${x} × ${x} = ${x*x}. Área: ${x*x}π m².`,
    `<b>Cilindro:</b> ${x*x} × ${h} = ${a}. Volume: ${f(a)}.`,
    `<b>Cone:</b> ${x*x} × ${c} = ${3*b}. Divida por três: ${3*b} ÷ 3 = ${b}. Volume: ${f(b)}.`,
    `<b>Somando:</b> ${a}π + ${b}π = ${f(a+b)}.`,
    `<b>Conferindo:</b> retire o cone. ${a+b} − ${b} = ${a}, o fator de π do cilindro.`,
    `<b>Cuidado:</b> divida por três apenas a parte que afunila.`
  ]};}
]);}});

topic({id:'c28-semelhanca-solidos',nome:'Semelhança de sólidos e proporção entre volumes',ano:'9º ano',area:'Geometria',
tags:'capítulo 28 volume de sólidos geométricos semelhança de sólidos semelhantes razão de semelhança proporcionalidade de volumes cubo da razão maquete tronco',
gen:function(r,i){
  var cm=g9un('cm'),vz=function(x){return n(x)+' vezes';},FR=[[1,2],[1,3],[2,3],[3,4],[2,5],[3,5],[1,4]];
  return mix(i,[
/* volume do maior */
function(){var k=r.i(2,5),V=r.i(2,30),t=r.p([['Dois cones','o'],['Dois cilindros','o'],['Dois prismas','o'],['Duas pirâmides','a']]),d='d'+t[1];return {q:t[0]+' são semelhantes. As medidas '+d+' maior são '+k+' vezes as '+d+' menor. Se o volume '+d+' menor é '+g9cm3(V)+', qual é o volume '+d+' maior?',a:g9cm3(V*k*k*k),o:g9Er(V*k*k*k,[V*k,V*k*k,V*k*3],g9cm3,V),s:[
    `<b>O que a questão pede:</b> ache o volume do sólido maior.`,
    `<b>O que já sabemos:</b> o menor ocupa ${g9cm3(V)}. Os sólidos são semelhantes, ou seja, têm a mesma forma. Cada comprimento do maior é ${k} vezes o correspondente do menor.`,
    `<b>A ideia:</b> imagine ampliar a base em duas direções e depois aumentar a altura. Como o volume mede o espaço em três direções, o fator de ampliação aparece três vezes.`,
    `<b>Base:</b> ${k} × ${k} = ${k*k} vezes a área inicial.`,
    `<b>Com a altura:</b> ${k*k} × ${k} = ${k**3} vezes o volume inicial.`,
    `<b>Volume maior:</b> ${V} × ${k**3} = ${g9cm3(V*k**3)}.`,
    `<b>Conferindo:</b> ${n(V*k**3)} ÷ ${k**3} = ${V} cm³.`,
    `<b>Cuidado:</b> multiplicar só por ${k} mudaria apenas uma das três direções.`
  ]};},
/* aresta multiplicada */
function(){var k=r.p([2,3,4,5,10]),nm={2:'dobrada',3:'triplicada',4:'multiplicada por 4',5:'multiplicada por 5',10:'multiplicada por 10'}[k],a=r.i(2,9);return {q:'A aresta de um cubo de '+a+' cm é '+nm+'. O volume do cubo fica quantas vezes maior?'+g9Semelhantes('cubo',Math.min(k,2.6),a+' cm',a*k+' cm'),a:vz(k*k*k),o:g9Er(k*k*k,[k,k*k,3*k],vz,1),s:[
    `<b>O que a questão pede:</b> descubra por quanto o volume do cubo foi multiplicado.`,
    `<b>O que já sabemos:</b> uma aresta é a borda entre duas faces. Ela passou de ${a} cm para ${a*k} cm.`,
    `<b>A ideia:</b> o volume é comprimento vezes largura vezes altura. Como as três medidas do cubo são iguais, a mesma mudança aparece em cada uma delas.`,
    `<b>Fator da aresta:</b> ${a*k} ÷ ${a} = ${k}.`,
    `<b>Fator da base:</b> ${k} × ${k} = ${k*k}.`,
    `<b>Fator do volume:</b> inclua a altura. ${k*k} × ${k} = ${k**3} vezes.`,
    `<b>Conferindo:</b> antes, a base tinha ${a} × ${a} = ${a*a} cm². Agora tem ${a*k} × ${a*k} = ${a*a*k*k} cm², um fator de ${k*k}. A altura ainda cresce ${k} vezes.`,
    `<b>Cuidado:</b> o desenho é ilustrativo. Use os valores escritos.`
  ]};},
/* volume do menor */
function(){var k=r.i(2,5),V=r.i(2,20),W=V*k*k*k;return {q:'Dois cilindros são semelhantes, e a razão entre as medidas do maior e do menor é '+k+'. O maior tem volume de '+g9cm3(W)+'. Qual é o volume do menor?',a:g9cm3(V),o:g9Er(V,[W/k,W/k/k,W/3/k].map(function(x){return rnd(x,1);}),g9cm3,1),s:[
    `<b>O que a questão pede:</b> ache o volume do cilindro menor.`,
    `<b>O que já sabemos:</b> o maior ocupa ${g9cm3(W)}. Como são semelhantes, cada comprimento do maior vale ${k} vezes o correspondente do menor.`,
    `<b>A ideia:</b> para voltar ao menor, divida as medidas pelo mesmo fator. A base circular depende do raio ao quadrado, então o fator entra duas vezes na base e mais uma na altura.`,
    `<b>Comparando as bases:</b> ${k} × ${k} = ${k*k}.`,
    `<b>Incluindo a altura:</b> ${k*k} × ${k} = ${k**3}.`,
    `<b>Reduzindo o volume:</b> ${n(W)} ÷ ${k**3} = ${g9cm3(V)}.`,
    `<b>Conferindo:</b> ${V} × ${k**3} = ${n(W)} cm³, o volume maior.`,
    `<b>Cuidado:</b> multiplicar pelo fator aumentaria um volume que já é o maior.`
  ]};},
/* razão dos volumes */
function(){var f=r.p(FR),a=f[0],b=f[1],t=function(x,y){return FQ(Q(x,y));};return {q:'A razão de semelhança entre dois sólidos é '+F(a,b)+'. Qual é a razão entre os volumes deles, na mesma ordem?',a:t(a*a*a,b*b*b),o:g9Et(t(a*a*a,b*b*b),[t(a*a,b*b),t(a,b),t(3*a,3*b+1),t(a*a*a,b*b),t(a,b*b*b)]),s:[
    `<b>O que a questão pede:</b> compare os volumes na mesma ordem das medidas dadas.`,
    `<b>O que já sabemos:</b> a razão, ou divisão entre comprimentos correspondentes, é ${F(a,b)}. Compare ${a} no primeiro sólido com ${b} no segundo.`,
    `<b>A ideia:</b> o volume depende de três direções. Multiplique a fração por ela mesma três vezes. Multiplique entre si os números de cima e faça o mesmo com os de baixo.`,
    `<b>Em cima:</b> ${a} × ${a} = ${a*a}. Depois ${a*a} × ${a} = ${a**3}.`,
    `<b>Embaixo:</b> ${b} × ${b} = ${b*b}. Depois ${b*b} × ${b} = ${b**3}.`,
    `<b>Razão dos volumes:</b> ${t(a**3,b**3)}.`,
    `<b>Conferindo:</b> a razão inicial é menor que um. Ao multiplicá-la três vezes, você obtém uma fração ainda menor.`,
    `<b>Cuidado:</b> inverter a fração compara o segundo sólido com o primeiro.`
  ]};},
/* razão das arestas a partir dos volumes */
function(){var f=r.p(FR),a=f[0],b=f[1],t=function(x,y){return FQ(Q(x,y));};return {q:'Dois cubos têm volumes de '+g9cm3(a*a*a)+' e '+g9cm3(b*b*b)+'. Qual é a razão entre a aresta do menor e a do maior?',a:t(a,b),o:g9Et(t(a,b),[t(a*a*a,b*b*b),t(a*a,b*b),t(a,b+1),t(a+1,b+3)]),s:[
    `<b>O que a questão pede:</b> compare a aresta do cubo menor com a do maior, nessa ordem.`,
    `<b>O que já sabemos:</b> a aresta é a borda entre duas faces. Os volumes são ${g9cm3(a**3)} e ${g9cm3(b**3)}.`,
    `<b>A ideia:</b> no cubo, a mesma medida aparece três vezes no produto que dá o volume. Para recuperar a aresta, procure o número que, usado como fator três vezes, produz esse volume. Essa é a raiz cúbica.`,
    `<b>Menor:</b> ${a} × ${a} = ${a*a} e ${a*a} × ${a} = ${a**3}. A aresta mede ${a} cm.`,
    `<b>Maior:</b> ${b} × ${b} = ${b*b} e ${b*b} × ${b} = ${b**3}. A aresta mede ${b} cm.`,
    `<b>Comparando:</b> divida a menor pela maior. A razão é ${t(a,b)}.`,
    `<b>Conferindo:</b> o número de cima é menor, como esperado.`,
    `<b>Cuidado:</b> dividir os volumes diretamente compara espaço ocupado, não comprimento.`
  ]};},
/* medida que falta */
function(){var x=r.i(2,8),h=r.i(3,12),k=r.i(2,4),cone=r.f()<.5,t=cone?'cones':'cilindros';if(x===h)h++;return {q:'Dois '+t+' são semelhantes. O menor tem raio '+x+' cm e altura '+h+' cm. O maior tem raio '+x*k+' cm. Qual é a altura do maior?'+g9Semelhantes(cone?'cone':'cil',Math.min(k,2.4),x+' cm',x*k+' cm',h+' cm','?'),a:cm(h*k),o:g9Er(h*k,[h+x*k-x,h*k*k,h+k],cm,1),s:[
    `<b>O que a questão pede:</b> ache a altura do maior dos dois ${t}.`,
    `<b>O que já sabemos:</b> o raio vai do centro até a borda da base. Ele passa de ${x} cm para ${x*k} cm. A altura menor é ${h} cm.`,
    `<b>A ideia:</b> sólidos semelhantes têm a mesma forma. Para conservar essa forma, a altura precisa crescer pelo mesmo fator que o raio. Divida o raio maior pelo menor.`,
    `<b>Comparando os raios:</b> ${x*k} ÷ ${x} = ${k}.`,
    `<b>Ampliando a altura:</b> ${h} × ${k} = ${h*k} cm.`,
    `<b>Conferindo:</b> compare também as alturas. ${h*k} ÷ ${h} = ${k}, o mesmo fator dos raios.`,
    `<b>Cuidado:</b> elevar o fator ao cubo serviria para volumes. Aqui você procura um comprimento.`
  ]};},
/* são semelhantes? */
function(){var a=r.i(2,5),b=r.i(3,7),c=r.i(4,9),k=r.i(2,4),sim=r.f()<.5,d=[a*k,b*k,c*k];if(!sim)d[r.i(0,2)]+=r.p([1,2]);return {q:'Uma caixa mede '+a+' cm × '+b+' cm × '+c+' cm e outra mede '+d.join(' cm × ')+' cm. Comparando as medidas nessa ordem, as duas caixas são semelhantes?',a:sim?'Sim':'Não',s:[
    `<b>O que a questão pede:</b> verifique se as duas caixas têm a mesma forma, mesmo com tamanhos diferentes.`,
    `<b>O que já sabemos:</b> a primeira mede ${a} cm por ${b} cm por ${c} cm. Compare as medidas na ordem em que aparecem.`,
    `<b>A ideia:</b> para serem semelhantes, todas as medidas precisam crescer pelo mesmo fator. Divida cada medida da segunda caixa pela correspondente da primeira.`,
    `<b>Primeira direção:</b> ${d[0]} ÷ ${a} ${d[0]%a?'≈':'='} ${n(d[0]/a,3)}.`,
    `<b>Segunda direção:</b> ${d[1]} ÷ ${b} ${d[1]%b?'≈':'='} ${n(d[1]/b,3)}.`,
    `<b>Terceira direção:</b> ${d[2]} ÷ ${c} ${d[2]%c?'≈':'='} ${n(d[2]/c,3)}.`,
    `<b>Conferindo:</b> com o fator ${k}, as medidas seriam ${a} × ${k} = ${a*k}, ${b} × ${k} = ${b*k} e ${c} × ${k} = ${c*k}. ${sim?'As três conferem. São semelhantes.':'Uma delas difere. As caixas não são semelhantes.'}`,
    `<b>Cuidado:</b> duas divisões iguais ainda deixam uma direção por conferir.`
  ]};},
/* miniatura */
function(){var k=r.p([2,5,10]),V=r.p([1,2,3,4])*k*k*k,o=r.p(['garrafa','caixa de leite','lata']),f=function(x){return n(x)+' mL';};return {q:'Uma miniatura de '+o+' foi feita na escala 1 : '+k+'. A original tem capacidade de '+f(V)+'. Qual é a capacidade da miniatura?',a:f(V/k/k/k),o:g9Er(V/k/k/k,[V/k,V/k/k,V/3].map(function(x){return rnd(x,2);}),f,1),s:[
    `<b>O que a questão pede:</b> ache a capacidade da miniatura de ${o}.`,
    `<b>O que já sabemos:</b> a original comporta ${f(V)}. Na escala 1 : ${k}, cada comprimento da miniatura vale uma parte de ${k} partes iguais da medida original.`,
    `<b>A ideia:</b> a capacidade mede o espaço interno. Pense em reduzir o comprimento e a largura do fundo e depois a altura. Cada direção acrescenta uma divisão pelo mesmo fator.`,
    `<b>Fator da base:</b> ${k} × ${k} = ${k*k}.`,
    `<b>Com a altura:</b> ${k*k} × ${k} = ${k**3}.`,
    `<b>Capacidade reduzida:</b> ${n(V)} ÷ ${k**3} = ${f(V/k**3)}.`,
    `<b>Conferindo:</b> multiplique de volta. ${V/k**3} × ${k**3} = ${f(V)}.`,
    `<b>Cuidado:</b> dividir uma vez só reduz um comprimento. O líquido ocupa três direções.`
  ]};},
/* cone cortado: cone menor */
function(){var d=r.p([2,3,4,5]),h=d*r.i(2,5),v=r.i(1,6),V=v*d*d*d;return {q:'Um cone de altura '+h+' cm e volume '+g9cm3(V)+' foi cortado por um plano paralelo à base, a '+h/d+' cm do vértice. Qual é o volume do cone menor, que ficou em cima?'+g9ConeCorte(1/d<.3?.32:1/d,h/d+' cm',h+' cm'),a:g9cm3(v),o:g9Er(v,[V/d,V/d/d,V-v],g9cm3,1),s:[
    `<b>O que a questão pede:</b> ache o volume do cone pequeno que ficou acima do corte.`,
    `<b>O que já sabemos:</b> a altura inteira é ${h} cm. Da ponta até o corte são ${h/d} cm. O cone todo ocupa ${g9cm3(V)}.`,
    `<b>A ideia:</b> o corte é paralelo à base, por isso a ponta conserva a forma do cone original. Compare as alturas para saber quanto cada comprimento diminuiu. No volume, a redução entra três vezes.`,
    `<b>Comparando alturas:</b> ${h} ÷ ${h/d} = ${d}.`,
    `<b>Fator da base:</b> ${d} × ${d} = ${d*d}.`,
    `<b>Incluindo a altura:</b> ${d*d} × ${d} = ${d**3}.`,
    `<b>Cone menor:</b> ${V} ÷ ${d**3} = ${g9cm3(v)}.`,
    `<b>Conferindo:</b> ${v} × ${d**3} = ${V} cm³.`,
    `<b>Cuidado:</b> subtrair esse resultado do volume original daria a parte de baixo. A pergunta pede a ponta.`
  ]};},
/* tronco */
function(){var d=r.p([2,3]),v=r.i(1,12),V=v*d*d*d,nm=d===2?'na metade da altura':'a um terço da altura, contando do vértice';return {q:'Uma pirâmide de volume '+g9cm3(V)+' foi cortada por um plano paralelo à base, '+nm+'. A parte de cima foi retirada. Qual é o volume da parte que sobrou (o tronco)?',a:g9cm3(V-v),o:g9Er(V-v,[V-V/d,v,V-V/d/d],g9cm3,1),s:[
    `<b>O que a questão pede:</b> meça o tronco, a parte da pirâmide que sobra depois de retirar a ponta.`,
    `<b>O que já sabemos:</b> o volume inicial é ${g9cm3(V)}. O corte foi feito ${nm}.`,
    `<b>A ideia:</b> como o corte acompanha a base, a ponta é uma pirâmide de mesma forma. Cada comprimento dela é o original dividido por ${d}. Para o volume, faça essa redução em três direções.`,
    `<b>Fator da base:</b> ${d} × ${d} = ${d*d}.`,
    `<b>Fator do volume:</b> ${d*d} × ${d} = ${d**3}.`,
    `<b>Ponta retirada:</b> ${V} ÷ ${d**3} = ${v} cm³.`,
    `<b>Parte restante:</b> ${V} − ${v} = ${g9cm3(V-v)}.`,
    `<b>Conferindo:</b> recoloque a ponta. ${V-v} + ${v} = ${V} cm³.`,
    `<b>Cuidado:</b> parar na divisão dá justamente o pedaço retirado.`
  ]};},
/* área × volume */
function(){var k=r.p([2,3,4,5]),A=r.i(2,20)*10;return {q:'Dois sólidos são semelhantes com razão '+k+' entre as medidas do maior e do menor. A área total do menor é '+A+' cm². Qual é a área total do maior?',a:n(A*k*k)+' cm²',o:g9Er(A*k*k,[A*k,A*k*k*k,A*2*k],g9un('cm²'),A),s:[
    `<b>O que a questão pede:</b> calcule a área total da superfície do sólido maior.`,
    `<b>O que já sabemos:</b> a superfície do menor cobre ${A} cm². Os sólidos têm a mesma forma e cada comprimento foi multiplicado por ${k}.`,
    `<b>A ideia:</b> imagine marcar um quadrado de 1 cm de lado na superfície. Ao ampliar a figura, tanto a largura quanto o comprimento desse quadrado são multiplicados pelo mesmo número.`,
    `<b>Fator da área:</b> ${k} × ${k} = ${k*k}.`,
    `<b>Área ampliada:</b> cada centímetro quadrado passa a ocupar ${k*k} cm². Logo ${A} × ${k*k} = ${n(A*k*k)} cm².`,
    `<b>Conferindo:</b> ${n(A*k*k)} ÷ ${k*k} = ${A} cm².`,
    `<b>Cuidado:</b> um terceiro fator serviria para o volume. A superfície tem apenas duas dimensões.`
  ]};}
]);}});
