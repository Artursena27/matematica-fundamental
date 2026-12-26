/* ===== 9º ANO — CAPÍTULO 27: GEOMETRIA NO PLANO CARTESIANO ===== */
function g9u(x){return n(x)+' u';}
function g9u2(x){return n(x)+' u²';}
/* diferença de coordenadas escrita com parênteses no negativo: 5 − (−2) */
function g9dif(b,a){return n(b)+' − '+p(a);}
/* catetos de um terno pitagórico pequeno, em ordem e sinais sorteados */
function g9Terno(r,max){var L=[[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17]].filter(function(t){return t[1]<=(max||8);}),t=r.p(L);return r.f()<.5?[t[0],t[1],t[2]]:[t[1],t[0],t[2]];}

topic({id:'c27-figuras',nome:'Figuras no plano cartesiano: pontos, segmentos e polígonos',ano:'9º ano',area:'Geometria',
tags:'capítulo 27 geometria no plano cartesiano coordenadas eixo x eixo y abscissa ordenada origem quadrantes segmento horizontal vertical inclinado polígono vértices representação de figuras',
gen:function(r,i){
  var dist=function(){var x,y;do{x=r.nz(-6,6);y=r.nz(-6,6);}while(Math.abs(x)===Math.abs(y));return [x,y];};
  var onde=function(x,y){return (x>0?x+' para a direita':-x+' para a esquerda')+' e '+(y>0?y+' para cima':-y+' para baixo');};
  return mix(i,[
/* ler um ponto no gráfico */
function(){var q=dist(),x=q[0],y=q[1];return {q:'Quais são as coordenadas do ponto P da figura?'+g9Plano({P:[{p:q,t:'P'}],lim:[-4,4,-4,4],r:'Plano cartesiano com o ponto P marcado'}),a:g9P(q),o:g9Et(g9P(q),r.sh([[y,x],[-x,y],[x,-y]]).map(g9P)),s:[
    `<b>O que a questão pede:</b> descubra as coordenadas de P, os dois números que dão o endereço dele no gráfico.`,
    `<b>O que já sabemos:</b> as duas linhas numeradas são os eixos. Elas se cruzam na origem, o ponto (0, 0).`,
    `<b>A ideia:</b> em (x, y), o x indica a coluna e o y indica a altura. Siga as linhas da grade para ler cada número.`,
    `<b>Achando o x:</b> a partir de P, ${y>0?'desça':'suba'} até o eixo x, a linha deitada. Você chega a ${n(x)}. À ${x>0?'direita':'esquerda'} do zero, o sinal é ${x>0?'positivo':'negativo'}.`,
    `<b>Achando o y:</b> volte a P e siga para a ${x>0?'esquerda':'direita'} até o eixo y, a linha em pé. Você lê ${n(y)}, ${y>0?'acima':'abaixo'} do zero.`,
    `<b>Juntando:</b> primeiro a coluna, depois a altura. Assim, <b>P${g9P(q)}</b>.`,
    `<b>Conferindo:</b> saia da origem e ande ${onde(x,y)}. Você chega a P.`,
    `<b>Cuidado:</b> ${g9P([y,x])} troca os números. Você iria parar na coluna ${n(y)}, fora de P.`
  ]};},
/* quadrante no gráfico */
function(){var k=r.i(0,3),nm=['1º','2º','3º','4º'],sg=[[1,1],[-1,1],[-1,-1],[1,-1]],let_=r.sh(['A','B','C','D']),V=sg.map(function(s){return [s[0]*r.i(1,5),s[1]*r.i(1,5)];});
  return {q:'Qual ponto da figura está no '+nm[k]+' quadrante?'+g9Plano({P:V.map(function(v,j){return {p:v,t:let_[j]};}),r:'Plano cartesiano com os pontos A, B, C e D, um em cada quadrante'}),a:'Ponto '+let_[k],o:[0,1,2,3].filter(function(j){return j!==k;}).map(function(j){return 'Ponto '+let_[j];}),s:[
    `<b>O que a questão pede:</b> encontre a letra do ponto que está no ${nm[k]} quadrante.`,
    `<b>O que já sabemos:</b> os eixos, as duas linhas numeradas, dividem o gráfico em quatro regiões. Cada região é um quadrante.`,
    `<b>A ideia:</b> comece em cima à direita e conte no sentido contrário ao dos ponteiros do relógio. O 2º fica em cima à esquerda, o 3º embaixo à esquerda e o 4º embaixo à direita.`,
    `<b>Localizando:</b> procure ${k<2?'em cima':'embaixo'} à ${sg[k][0]>0?'direita':'esquerda'}. Ali está o <b>ponto ${let_[k]}</b>.`,
    `<b>Conferindo:</b> em ${let_[k]}${g9P(V[k])}, o primeiro número é ${sg[k][0]>0?'positivo':'negativo'} porque o ponto está à ${sg[k][0]>0?'direita':'esquerda'} do centro. O segundo é ${k<2?'positivo':'negativo'} porque ele está ${k<2?'acima':'abaixo'} do centro.`,
    `<b>Cuidado:</b> ${let_[k^1]} também está ${k<2?'em cima':'embaixo'}, mas fica do outro lado do eixo vertical, a linha em pé.`
  ]};},
/* tipo do segmento */
function(){var t=r.i(0,2),x=r.i(-6,6),y=r.i(-6,6),x2,y2;do{x2=r.i(-6,6);}while(x2===x);do{y2=r.i(-6,6);}while(y2===y);var A=[x,y],B=t===0?[x2,y]:t===1?[x,y2]:[x2,y2],nm=['Horizontal','Vertical','Inclinado'];
  return {q:'Como é o segmento de extremos A'+g9P(A)+' e B'+g9P(B)+' no plano cartesiano?',a:nm[t],o:nm.filter(function(_,j){return j!==t;}),s:[
    `<b>O que a questão pede:</b> imagine um traço reto de A até B. Você precisa dizer se esse segmento fica deitado, em pé ou inclinado.`,
    `<b>O que já sabemos:</b> em A${g9P(A)} e B${g9P(B)}, o primeiro número indica a coluna (x) e o segundo indica a altura (y).`,
    `<b>A ideia:</b> veja o que muda no caminho de A até B. Cada mudança indica um movimento.`,
    `<b>Comparando as colunas:</b> ${t===1?'o x vale '+n(x)+' nos dois pontos. Você não anda para os lados.':'o x passa de '+n(x)+' para '+n(x2)+'. Você anda para a '+(x2>x?'direita':'esquerda')+'.'}`,
    `<b>Comparando as alturas:</b> ${t===0?'o y vale '+n(y)+' nos dois pontos. Você não sobe nem desce.':'o y passa de '+n(y)+' para '+n(y2)+'. Você '+(y2>y?'sobe':'desce')+'.'}`,
    `<b>Conferindo:</b> trace o caminho com o dedo. ${['Só há movimento para o lado. O segmento é <b>horizontal</b>.','Você só muda de altura. O segmento é <b>vertical</b>.','Você muda de coluna e de altura ao mesmo tempo. O segmento é <b>inclinado</b>.'][t]}`+g9Plano({S:[{a:A,b:B}],P:[{p:A,t:'A'},{p:B,t:'B'}],m:230}),
    `<b>Cuidado:</b> ${['um segmento vertical manteria o x igual, mas aqui ele muda.','um segmento horizontal manteria o y igual, mas aqui ele muda.','olhar só o x pode fazer você escolher horizontal. Para isso, as alturas teriam de ser iguais.'][t]}`
  ]};},
/* ponto sobre o eixo */
function(){var v=r.nz(-9,9),ex=r.f()<.5,q=ex?[v,0]:[0,v];return {q:'Onde fica o ponto '+g9P(q)+' no plano cartesiano?',a:ex?'Sobre o eixo x':'Sobre o eixo y',o:[ex?'Sobre o eixo y':'Sobre o eixo x',ex?(v>0?'No 1º quadrante':'No 2º quadrante'):(v>0?'No 1º quadrante':'No 4º quadrante'),'Na origem'],s:[
    `<b>O que a questão pede:</b> descubra onde fica o ponto ${g9P(q)}.`,
    `<b>O que já sabemos:</b> os eixos são duas linhas numeradas. O eixo x fica deitado e o eixo y fica em pé. Eles se cruzam na origem, (0, 0).`,
    `<b>A ideia:</b> o primeiro número indica quanto andar para o lado e o segundo indica quanto subir ou descer. Zero significa que você não se move naquela direção.`,
    `<b>Marcando:</b> ${ex?'saia da origem e ande '+Math.abs(v)+' para a '+(v>0?'direita':'esquerda')+'. Como y = 0, você não sobe nem desce.':'como x = 0, fique na coluna da origem. Agora '+(v>0?'suba':'desça')+' '+Math.abs(v)+'.'} O ponto fica <b>sobre o eixo ${ex?'x':'y'}</b>.`,
    `<b>Conferindo:</b> siga o eixo ${ex?'x':'y'} até a marca ${n(v)}. É ali que você parou.`,
    `<b>Cuidado:</b> para ficar na origem, os dois números teriam de ser zero. E um ponto sobre um eixo fica na divisa entre regiões, fora dos quatro quadrantes.`
  ]};},
/* como marcar */
function(){var q=dist(),x=q[0],y=q[1],a=onde(x,y);return {q:'Saindo da origem, o que devo andar para marcar o ponto '+g9P(q)+'?',a:a,o:g9Et(a,[onde(y,x),onde(-x,y),onde(x,-y)]),s:[
    `<b>O que a questão pede:</b> descreva o caminho da origem, o ponto (0, 0), até ${g9P(q)}.`,
    `<b>O que já sabemos:</b> o primeiro número, x, indica o movimento para o lado. O segundo, y, indica o movimento para cima ou para baixo.`,
    `<b>A ideia:</b> o sinal escolhe a direção. O número sem o sinal diz quantos espaços da grade você percorre.`,
    `<b>Andando para o lado:</b> x = ${n(x)}. Como é ${x>0?'positivo':'negativo'}, ande ${Math.abs(x)} para a ${x>0?'direita':'esquerda'}. Você chega a ${g9P([x,0])}.`,
    `<b>Mudando de altura:</b> y = ${n(y)}. Como é ${y>0?'positivo':'negativo'}, ${y>0?'suba':'desça'} ${Math.abs(y)}. O caminho completo é <b>${a}</b>.`,
    `<b>Conferindo:</b> faça o caminho de volta. ${y>0?'Desça':'Suba'} ${Math.abs(y)} e ande ${Math.abs(x)} para a ${x>0?'esquerda':'direita'}. Você volta a (0, 0).`,
    `<b>Cuidado:</b> andar ${onde(y,x)} leva a ${g9P([y,x])}. Nesse caminho, você usou o segundo número para andar de lado.`
  ]};},
/* ler o vértice de um polígono */
function(){var dx=r.i(-4,0),dy=r.i(-4,0),V=r.p([[[0,0],[5,1],[3,4]],[[0,1],[4,0],[6,3],[2,5]],[[0,0],[5,0],[6,3],[1,3]],[[1,0],[4,0],[5,3],[2,5],[0,3]]]).map(function(v){return [v[0]+dx,v[1]+dy];}),c=V.map(function(_,j){return j;}).filter(function(j){return V[j][0]!==V[j][1]&&V[j][0]!==0&&V[j][1]!==0;}),k=c.length?r.p(c):0,q=V[k],l='ABCDE'[k];
  return {q:'Na figura, quais são as coordenadas do vértice '+l+'?'+g9Plano({G:V,P:g9Let(V),r:'Polígono desenhado no plano cartesiano'}),a:g9P(q),o:g9Et(g9P(q),[[q[1],q[0]],[-q[0],q[1]],[q[0],-q[1]],[q[0]+1,q[1]],[q[0],q[1]+1],[q[0]-1,q[1]]].map(g9P)),s:[
    `<b>O que a questão pede:</b> leia as coordenadas de ${l}, os dois números que indicam onde esse ponto fica.`,
    `<b>O que já sabemos:</b> um vértice é o canto onde dois lados se encontram. Procure o canto marcado com a letra ${l}.`,
    `<b>A ideia:</b> use as linhas da grade. O primeiro número mostra a coluna (x) e o segundo mostra a altura (y).`,
    `<b>Lendo a coluna:</b> ${q[1]===0?'o ponto já está sobre o eixo x, a linha deitada.':(q[1]>0?'desça':'suba')+' em linha reta até o eixo x, a linha deitada.'} Leia x = ${n(q[0])}.`,
    `<b>Lendo a altura:</b> ${q[0]===0?'o ponto já está sobre o eixo y, a linha em pé.':'parta de '+l+' e siga para a '+(q[0]>0?'esquerda':'direita')+' até o eixo y, a linha em pé.'} Leia y = ${n(q[1])}.`,
    `<b>Conferindo:</b> onde a coluna ${n(q[0])} cruza a linha de altura ${n(q[1])}, você encontra <b>${l}${g9P(q)}</b>.`,
    `<b>Cuidado:</b> ${q[0]!==q[1]?g9P([q[1],q[0]])+' coloca a altura no lugar da coluna.':'se os dois números coincidem, escreva os dois mesmo assim.'} Use o canto da figura como referência, não a posição da letra.`
  ]};},
/* nome da figura */
function(){var x=r.i(-5,0),y=r.i(-5,0),k=r.i(0,3),b,h,V,nm,ex,er;
  if(k===0){b=r.i(2,5);V=[[x,y],[x+b,y],[x+b,y+b],[x,y+b]];nm='Quadrado';er=['Retângulo','Losango','Trapézio'];ex='Os lados AB e BC medem '+b+' e são perpendiculares: 4 lados iguais e 4 ângulos retos. Todo quadrado também é retângulo e losango, mas o nome mais preciso é quadrado.';}
  else if(k===1){b=r.i(4,6);h=r.i(2,b-1);V=[[x,y],[x+b,y],[x+b,y+h],[x,y+h]];nm='Retângulo';er=['Quadrado','Losango','Trapézio'];ex='Os quatro ângulos são retos, mas AB mede '+b+' e BC mede '+h+': os lados não são todos iguais.';}
  else if(k===2){b=r.i(2,3);h=b===2?r.i(3,4):r.p([1,4]);V=[[x+b,y],[x+2*b,y+h],[x+b,y+2*h],[x,y+h]];nm='Losango';er=['Quadrado','Retângulo','Trapézio'];ex='Cada lado anda '+b+' na horizontal e '+h+' na vertical, então os quatro lados são iguais. As diagonais medem '+2*b+' e '+2*h+': como são diferentes, não é quadrado.';}
  else{b=r.i(5,7);h=r.i(2,4);V=[[x,y],[x+b,y],[x+b-2,y+h],[x+1,y+h]];nm='Trapézio';er=['Quadrado','Retângulo','Losango'];ex='AB e CD são horizontais (paralelos), com medidas diferentes ('+b+' e '+(b-3)+'). Os outros dois lados são inclinados e não são paralelos.';}
  return {q:'Os pontos '+g9Lista(V)+', ligados nessa ordem, formam um quadrilátero. Qual é o nome mais preciso dele?',a:nm,o:er,s:k<2?[
    `<b>O que a questão pede:</b> escolha o nome mais preciso para a figura de quatro lados.`,
    `<b>O que já sabemos:</b> ligue ${g9Lista(V)} nessa ordem e volte a A. Em cada par, o primeiro número indica a coluna e o segundo, a altura.`+g9Plano({G:V,P:g9Let(V),m:230}),
    `<b>A ideia:</b> AB e CD ficam deitados, pois cada um liga pontos de mesma altura. BC e DA ficam em pé, pois cada um liga pontos da mesma coluna. Assim, os quatro cantos formam ângulos retos, como os de uma folha de caderno.`,
    `<b>Medindo AB:</b> subtraia a coluna da esquerda da coluna da direita. ${g9dif(x+b,x)} = ${b}.`,
    `<b>Medindo BC:</b> subtraia a altura de baixo da altura de cima. ${g9dif(V[2][1],y)} = ${V[2][1]-y}.`,
    `<b>Conferindo:</b> CD cobre as mesmas colunas que AB, e DA cobre as mesmas alturas que BC. ${k===0?'Os quatro lados medem '+b+'. É um <b>quadrado</b>.':'Os lados alternam entre '+b+' e '+h+'. É um <b>retângulo</b>.'}`,
    `<b>Cuidado:</b> ${k===0?'retângulo também descreve a figura, mas quadrado informa ainda que todos os lados são iguais.':'para ser quadrado, AB e BC também precisariam ter a mesma medida.'}`
  ]:k===2?[
    `<b>O que a questão pede:</b> descubra o nome mais preciso da figura de quatro lados.`,
    `<b>O que já sabemos:</b> ligue ${g9Lista(V)} e volte a A. O primeiro número indica a coluna e o segundo, a altura.`+g9Plano({G:V,P:g9Let(V),m:230}),
    `<b>A ideia:</b> compare os lados pela grade. Movimentos iguais em largura e altura dão traços de mesmo comprimento.`,
    `<b>De A até B:</b> para a direita, ${g9dif(V[1][0],V[0][0])} = ${b}.`,
    `<b>Subindo até B:</b> a mudança de altura é ${g9dif(V[1][1],y)} = ${h}.`,
    `<b>Comparando:</b> BC sobe à esquerda. CD desce à esquerda. DA desce à direita. Em cada trecho, conte ${b} para o lado e ${h} para cima ou para baixo. Quatro lados iguais formam um <b>losango</b>.`,
    `<b>Conferindo:</b> as diagonais ligam cantos opostos. De D a B, a largura é ${g9dif(V[1][0],x)} = ${2*b}.`,
    `<b>Medindo AC:</b> a altura é ${g9dif(V[2][1],y)} = ${2*h}.`,
    `<b>Cuidado:</b> um quadrado também tem quatro lados iguais, mas suas diagonais seriam iguais.`
  ]:[
    `<b>O que a questão pede:</b> identifique a figura de quatro lados.`,
    `<b>O que já sabemos:</b> ligue ${g9Lista(V)} e volte a A. Cada par indica a coluna e a altura, nessa ordem.`+g9Plano({G:V,P:g9Let(V),m:230}),
    `<b>A ideia:</b> procure lados paralelos. Eles seguem na mesma direção e nunca se encontram, mesmo se você prolongar os traços.`,
    `<b>Comparando as alturas:</b> A e B estão na altura ${n(y)}. C e D estão na altura ${n(y+h)}. Por isso, AB e CD são dois lados deitados e paralelos.`,
    `<b>Olhando os outros lados:</b> de A para D você sobe para a direita. De B para C você sobe para a esquerda. Esses lados se aproximam. Só há um par de lados paralelos, então é um <b>trapézio</b>.`,
    `<b>Conferindo:</b> a largura de baixo é ${g9dif(x+b,x)} = ${b}.`,
    `<b>Medindo em cima:</b> de D a C, a largura é ${g9dif(x+b-2,x+1)} = ${b-3}.`,
    `<b>Cuidado:</b> num retângulo, as duas larguras seriam iguais. Aqui a de cima é menor.`
  ]};},
/* polígono pelo número de vértices */
function(){var k=r.i(0,3),V=[[[0,0],[5,1],[2,4]],[[0,0],[5,-1],[6,3],[1,4]],[[1,0],[4,0],[5,3],[2,5],[0,3]],[[1,0],[4,0],[6,2],[4,4],[1,4],[-1,2]]][k],dx=r.i(-5,1),dy=r.i(-5,1),N=['Triângulo','Quadrilátero','Pentágono','Hexágono'];V=V.map(function(v){return [v[0]+dx,v[1]+dy];});
  return {q:'Ligando os pontos '+g9Lista(V)+' nessa ordem e voltando ao A, que polígono aparece?',a:N[k],o:N.filter(function(_,j){return j!==k;}),s:[
    `<b>O que a questão pede:</b> dê o nome do polígono, a figura fechada feita de traços retos.`,
    `<b>O que já sabemos:</b> cada ponto é um vértice, ou seja, um canto. As letras indicam a ordem em que você liga esses cantos.`,
    `<b>A ideia:</b> cada vez que você sai de um canto para chegar ao próximo, desenha um lado. Ao fechar a figura, há tantos lados quanto cantos.`,
    `<b>Contando os cantos:</b> ${Array.from('ABCDEF'.slice(0,V.length)).join(', ')}. São ${V.length} pontos diferentes.`,
    `<b>Contando os lados:</b> ${V.map(function(_,j){return 'ABCDEF'[j]+'ABCDEF'[(j+1)%V.length];}).join(', ')}. Com ${V.length} lados, a figura é um <b>${N[k].toLowerCase()}</b>.`,
    `<b>Conferindo:</b> siga ${Array.from('ABCDEF'.slice(0,V.length)).join(' → ')} → A com o dedo. Cada seta representa um lado.`+g9Plano({G:V,P:g9Let(V),m:230}),
    `<b>Cuidado:</b> a volta de ${'ABCDEF'[V.length-1]} até A fecha a figura. Ela acrescenta um lado, mas A já entrou na contagem dos cantos.`
  ]};},
/* vértice que falta: retângulo */
function(){var x=r.i(-6,1),y=r.i(-6,1),b=r.i(2,6),h=r.i(2,6),V=[[x,y],[x+b,y],[x+b,y+h],[x,y+h]],D=V[3];return {q:'Um retângulo ABCD tem vértices '+g9Lista(V.slice(0,3))+'. Quais são as coordenadas do vértice D?',a:g9P(D),o:g9Et(g9P(D),[[D[1],D[0]],[x-b,y+h],[x,y-h],[x+b,y-h],[x+1,y+h]].map(g9P)),s:[
    `<b>O que a questão pede:</b> encontre D, o quarto canto do retângulo.`,
    `<b>O que já sabemos:</b> em ${g9Lista(V.slice(0,3))}, o primeiro número indica a coluna (x) e o segundo, a altura (y).`,
    `<b>A ideia:</b> A e B têm a mesma altura, então AB fica deitado. B e C têm a mesma coluna, então BC fica em pé. Os lados opostos do retângulo seguem essas mesmas direções.`,
    `<b>Achando o x:</b> imagine um traço em pé saindo de A. D fica nessa coluna, logo x = ${n(x)}.`,
    `<b>Achando o y:</b> imagine um traço deitado saindo de C. D fica nessa altura, logo y = ${n(y+h)}.`,
    `<b>Conferindo:</b> os traços se cruzam em <b>D${g9P(D)}</b>. De D até C, conte as colunas como de A até B. ${g9dif(x+b,x)} = ${b}.`+g9Plano({G:V,P:g9Let(V),m:230}),
    `<b>Cuidado:</b> ${g9P([x,y-h])} fica abaixo de A. Como de B até C você sobe, de A até D você também precisa subir.`
  ]};},
/* vértice que falta: paralelogramo */
function(){var x=r.i(-5,0),y=r.i(-4,1),b=r.i(3,6),t=r.i(1,3),h=r.i(2,4),V=[[x,y],[x+b,y],[x+b+t,y+h],[x+t,y+h]],D=V[3];return {q:'Um paralelogramo ABCD tem vértices '+g9Lista(V.slice(0,3))+'. Quais são as coordenadas do vértice D?',a:g9P(D),o:g9Et(g9P(D),[[x,y+h],[x-t,y+h],[D[1],D[0]],[x+t,y-h],[x+t+1,y+h]].map(g9P)),s:[
    `<b>O que a questão pede:</b> encontre D, o canto que falta no paralelogramo.`,
    `<b>O que já sabemos:</b> temos ${g9Lista(V.slice(0,3))}. Cada par indica a coluna (x) e a altura (y), nessa ordem.`,
    `<b>A ideia:</b> os lados opostos têm o mesmo comprimento e a mesma direção. Repita de C até D o caminho de B até A.`,
    `<b>Medindo o caminho:</b> B e A estão na altura ${n(y)}. Conte para a esquerda. ${g9dif(x+b,x)}${x<0?" = "+n(x+b)+" + "+n(-x):""} = ${b}.`,
    `<b>Achando o x:</b> saia de C e ande ${b} para a esquerda. ${n(x+b+t)} − ${b} = ${n(x+t)}.`,
    `<b>Achando o y:</b> como você não subiu nem desceu, mantenha a altura de C. Assim, y = ${n(y+h)} e <b>D${g9P(D)}</b>.`,
    `<b>Conferindo:</b> volte de D para a direita. ${n(x+t)} + ${b} = ${n(x+b+t)}. Você chega a C.`+g9Plano({G:V,P:g9Let(V),m:230}),
    `<b>Cuidado:</b> ${g9P([x,y+h])} fica direto acima de A. Mas de B para C você também anda para a direita.`
  ]};},
/* mesma horizontal / vertical */
function(){var hz=r.f()<.5,a=r.i(1,6),b;do{b=r.nz(-6,6);}while(Math.abs(b)===a);var c;do{c=r.nz(-7,7);}while(Math.abs(c)===a||Math.abs(c)===Math.abs(b));var ok=hz?[c,b]:[a,c],er=hz?[[a,c],[b,a],[-a,-b]]:[[c,b],[b,a],[-a,-b]],T=r.sh([ok].concat(er)),nm=T.map(function(q,j){return 'PQRS'[j]+g9P(q);}),k=T.indexOf(ok);
  return {q:'Qual destes pontos forma com A'+g9P([a,b])+' um segmento '+(hz?'horizontal':'vertical')+': '+nm.slice(0,3).join(', ')+' ou '+nm[3]+'?',a:nm[k],o:nm.filter(function(_,j){return j!==k;}),s:[
    `<b>O que a questão pede:</b> escolha o ponto que, ligado a A, forma um segmento ${hz?'horizontal, um traço deitado':'vertical, um traço em pé'}.`,
    `<b>O que já sabemos:</b> em A${g9P([a,b])}, o primeiro número indica a coluna (x = ${a}) e o segundo indica a altura (y = ${n(b)}).`,
    `<b>A ideia:</b> ${hz?'se você só anda para o lado, a coluna muda e a altura fica igual.':'se você só sobe ou desce, a altura muda e a coluna fica igual.'}`,
    `<b>Procurando nas opções:</b> olhe o ${hz?'segundo':'primeiro'} número de cada ponto. Só <b>${nm[k]}</b> tem ${hz?'y = '+n(b):'x = '+a}, como A.`,
    `<b>Conferindo:</b> para chegar a esse ponto, você ${hz?'vai para a '+(c>a?'direita':'esquerda')+' sem subir nem descer.':(c>b?'sobe':'desce')+' sem sair da coluna '+a+'.'}`,
    `<b>Cuidado:</b> ${nm[T.indexOf(er[0])]} mantém ${hz?'a coluna de A e muda a altura. Isso dá um segmento vertical.':'a altura de A e muda a coluna. Isso dá um segmento horizontal.'}`
  ]};}
]);}});

topic({id:'c27-distancia',nome:'Distância entre dois pontos no plano cartesiano',ano:'9º ano',area:'Geometria',
tags:'capítulo 27 geometria no plano cartesiano distância entre dois pontos teorema de pitágoras segmento comprimento catetos hipotenusa',
gen:function(r,i){
  var passos=function(A,B,d,c){var b=Math.abs(B[0]-A[0]),h=Math.abs(B[1]-A[1]),k=b*b+h*h,w=simpRad(k);return [
    `<b>O que a questão pede:</b> ache a distância em linha reta entre ${g9P(A)} e ${g9P(B)}${c?' na escala do mapa':''}.`,
    `<b>O que já sabemos:</b> o primeiro número indica a coluna e o segundo, a altura.${c?' Cada unidade vale '+c[0]+' '+c[1]+'.':''}`,
    `<b>A ideia:</b> ande para o lado e depois na vertical. Os trechos formam um canto reto. Pelo teorema de Pitágoras, o quadrado da distância direta é a soma dos quadrados desses trechos.`,
    `<b>Na horizontal:</b> ${g9dif(Math.max(A[0],B[0]),Math.min(A[0],B[0]))} = ${b}.`,
    `<b>Na vertical:</b> ${g9dif(Math.max(A[1],B[1]),Math.min(A[1],B[1]))} = ${h}.`,
    `<b>Elevando ao quadrado:</b> ${b} × ${b} = ${b*b}.`,
    `<b>Segundo trecho:</b> ${h} × ${h} = ${h*h}.`,
    `<b>Somando:</b> ${b*b} + ${h*h} = ${k}.`,
    `<b>Extraindo a raiz:</b> ${d?raiz(k)+' = '+d+' u, pois '+d+' × '+d+' = '+k+'.':w[0]>1?k+' = '+w[0]*w[0]+' × '+w[1]+'. Como '+w[0]+'² = '+w[0]*w[0]+', sai '+w[0]+' da raiz. Resultado: '+rad(w[0],w[1])+' u.':raiz(k)+' u. Nenhum quadrado perfeito maior que 1 divide '+k+', então a raiz já está simplificada.'}`,
    ...(c?['<b>Convertendo:</b> '+d+' × '+c[0]+' = '+n(d*c[0])+' '+c[1]+'.']:[]),
    `<b>Conferindo:</b> a diagonal supera o maior trecho, pois ${k} é maior que ${Math.max(b*b,h*h)}.`,
    `<b>Cuidado:</b> ${b} + ${h} = ${b+h} mede o caminho com uma curva. A reta é mais curta.`
  ];};
  var geral=function(m){var t=g9Terno(r,m),x=r.i(-5,3),y=r.i(-5,3),A=[x,y],B=[x+t[0]*r.s(),y+t[1]*r.s()];return {A:A,B:B,b:t[0],h:t[1],d:t[2]};};
  var reto=function(x,d,eixo,fixo){return [
    `<b>O que a questão pede:</b> meça a distância entre os pontos em unidades da grade.`,
    `<b>O que já sabemos:</b> os dois têm ${eixo==='x'?'a mesma altura, y':'a mesma coluna, x'} = ${n(fixo)}. Só muda ${eixo==='x'?'a coluna':'a altura'}, de ${n(x)} até ${n(x+d)}, lendo do menor valor para o maior.`,
    `<b>A ideia:</b> imagine uma régua no eixo ${eixo}. A distância conta os espaços entre as marcas. Por isso, tire a marca menor da maior.`,
    `<b>Subtraindo:</b> ${g9dif(x+d,x)}${x<0?' = '+n(x+d)+' + '+(-x):''} = ${d} u.`,
    `<b>Conferindo:</b> avance essa distância desde a marca menor. ${n(x)} + ${d} = ${n(x+d)}. Você chega à outra marca.`,
    `<b>Cuidado:</b> se contar também o ponto de partida, vai achar ${d+1}. O primeiro espaço termina só na marca seguinte.`
  ];};
  return mix(i,[
/* inclinado com figura */
function(){var z=geral(8),C=[z.B[0],z.A[1]];return {q:'Qual é a distância entre os pontos A'+g9P(z.A)+' e B'+g9P(z.B)+' da figura, em unidades (u)?'+g9Plano({S:[{a:z.A,b:C,c:G9_LA,d:1,w:2},{a:C,b:z.B,c:G9_VD,d:1,w:2},{a:z.A,b:z.B}],P:[{p:z.A,t:'A'},{p:z.B,t:'B'}],r:'Segmento AB inclinado com o triângulo retângulo tracejado'}),a:g9u(z.d),o:g9Er(z.d,[z.b+z.h,Math.abs(z.b-z.h),z.d+1],g9u,1),s:passos(z.A,z.B,z.d)};},
/* horizontal */
function(){var x=r.i(-9,3),y=r.nz(-8,8),d=r.i(3,12),A=[x,y],B=[x+d,y];if(r.f()<.5){var t=A;A=B;B=t;}return {q:'Qual é a distância entre A'+g9P(A)+' e B'+g9P(B)+', em unidades (u)?',a:g9u(d),o:g9Er(d,[Math.abs(A[0]+B[0]),d+Math.abs(y),d+1,d-1],g9u,1),s:reto(x,d,'x',y)};},
/* vertical */
function(){var y=r.i(-9,3),x=r.nz(-8,8),d=r.i(3,12),A=[x,y],B=[x,y+d];if(r.f()<.5){var t=A;A=B;B=t;}return {q:'Qual é a distância entre A'+g9P(A)+' e B'+g9P(B)+', em unidades (u)?',a:g9u(d),o:g9Er(d,[Math.abs(A[1]+B[1]),d+Math.abs(x),d+1,d-1],g9u,1),s:reto(y,d,'y',x)};},
/* inclinado sem figura */
function(){var z=geral(12);return {q:'Calcule a distância entre A'+g9P(z.A)+' e B'+g9P(z.B)+', em unidades (u).',a:g9u(z.d),o:g9Er(z.d,[z.b+z.h,Math.abs(z.b-z.h),z.d+2],g9u,1),s:passos(z.A,z.B,z.d)};},
/* resultado com raiz */
function(){var b,h,k,s;do{b=r.i(1,7);h=r.i(1,7);k=b*b+h*h;s=simpRad(k);}while(s[1]===1);var A=[r.i(-5,2),r.i(-5,2)],B=[A[0]+b*r.s(),A[1]+h*r.s()],f=function(q){var w=simpRad(q);return rad(w[0],w[1])+' u';},a=f(k);return {q:'Calcule a distância entre A'+g9P(A)+' e B'+g9P(B)+'. Deixe a resposta com raiz, simplificada.',a:a,o:g9Et(a,[(b+h)+' u',f(b+h),f(k+1),f(k+2),f(k+3)]),s:passos(A,B)};},
/* distância até a origem */
function(){var t=g9Terno(r,15),P=[t[0]*r.s(),t[1]*r.s()];return {q:'Qual é a distância do ponto P'+g9P(P)+' até a origem, em unidades (u)?',a:g9u(t[2]),o:g9Er(t[2],[t[0]+t[1],Math.abs(t[0]-t[1]),Math.max(t[0],t[1])],g9u,1),s:passos([0,0],P,t[2])};},
/* problema: mapa */
function(){var z=geral(8),c=r.p([[1,'km'],[2,'km'],[10,'m'],[100,'m']]),L=r.p([['a casa de Ana','a escola'],['a farmácia','o hospital'],['a praça','a biblioteca'],['o porto','a ilha']]),f=function(x){return n(x)+' '+c[1];};return {q:'Num mapa quadriculado, cada unidade vale '+c[0]+' '+c[1]+'. '+L[0].charAt(0).toUpperCase()+L[0].slice(1)+' está em A'+g9P(z.A)+' e '+L[1]+' está em B'+g9P(z.B)+'. Qual é a distância em linha reta entre os dois lugares?',a:f(z.d*c[0]),o:g9Er(z.d*c[0],[(z.b+z.h)*c[0],c[0]===1?z.d+2:z.d,(z.d+1)*c[0]],f,c[0]),s:passos(z.A,z.B,z.d,c)};},
/* mais perto da origem */
function(){var V=[],D=[];while(V.length<4){var q=[r.nz(-7,7),r.nz(-7,7)],d=q[0]*q[0]+q[1]*q[1];if(D.indexOf(d)<0){V.push(q);D.push(d);}}var m=Math.min.apply(0,D),k=D.indexOf(m),nm=V.map(function(v,j){return 'ABCD'[j]+g9P(v);});return {q:'Entre os pontos '+g9Lista(V)+', qual está mais perto da origem?',a:nm[k],o:nm.filter(function(_,j){return j!==k;}),s:[
    `<b>O que a questão pede:</b> descubra qual ponto fica mais perto da origem, o cruzamento dos eixos em (0, 0).`,
    `<b>O que já sabemos:</b> em cada par, x mede o deslocamento lateral e y, o vertical.`,
    `<b>A ideia:</b> pelo teorema de Pitágoras, a distância ao quadrado vale x² + y². Multiplicar um número por ele mesmo elimina o sinal negativo. Compare os resultados sem tirar as raízes, pois a menor distância também tem o menor quadrado.`,
    ...V.map(function(v,j){return '<b>Ponto '+'ABCD'[j]+':</b> '+p(v[0])+'² + '+p(v[1])+'² = '+v[0]*v[0]+' + '+v[1]*v[1]+' = '+D[j]+'.';}),
    `<b>Conferindo:</b> ${m} é menor que os outros três valores. Portanto, escolha ${nm[k]}.`,
    `<b>Cuidado:</b> olhar só a primeira coordenada ignora quanto você precisa subir ou descer.`
  ]};},
/* classificar o triângulo */
function(){var x=r.i(-5,0),y=r.i(-4,0),k=r.i(1,4),h=r.i(2,6),iso=r.f()<.6,e=iso?0:r.i(1,2);if(!iso){k=r.i(3,4);h=r.i(3,5);}var A=[x,y],B=[x+2*k,y],C=[x+k+e,y+h],ac=(k+e)*(k+e)+h*h,bc=(k-e)*(k-e)+h*h,ab=4*k*k,igual=ac===bc||ac===ab||bc===ab,nm=['Isósceles','Escaleno','Equilátero'],a=igual?'Isósceles':'Escaleno';
  return {q:'O triângulo de vértices '+g9Lista([A,B,C])+' é classificado, quanto aos lados, como:',a:a,o:nm.filter(function(t){return t!==a;}),s:[
    `<b>O que a questão pede:</b> classifique o triângulo comparando seus três lados.`,
    `<b>O que já sabemos:</b> A e B têm altura ${n(y)}. C está acima dos dois.`,
    `<b>A ideia:</b> compare os quadrados dos comprimentos. Pelo teorema de Pitágoras, basta somar os quadrados das mudanças de coluna e altura. Lados iguais dão resultados iguais.`,
    `<b>Base AB:</b> ${g9dif(B[0],x)} = ${2*k}. Logo AB² = ${2*k}² = ${ab}.`,
    `<b>Subida:</b> ${g9dif(C[1],y)} = ${h}.`,
    `<b>De A até C:</b> ${g9dif(C[0],x)} = ${k+e} na horizontal. AC² = ${(k+e)**2} + ${h*h} = ${ac}.`,
    `<b>De B até C:</b> ${g9dif(B[0],C[0])} = ${k-e} na horizontal. BC² = ${(k-e)**2} + ${h*h} = ${bc}.`,
    `<b>Conferindo:</b> ${igual?'dois resultados coincidem. Dois lados iguais tornam o triângulo isósceles.':'os três valores são diferentes. Com três lados diferentes, o triângulo é escaleno.'}`,
    `<b>Cuidado:</b> para ser equilátero, os três resultados precisariam coincidir.`
  ]};},
/* coordenada que falta, segmento horizontal */
function(){var x=r.i(-8,4),y=r.nz(-6,6),d=r.i(3,11),dir=r.f()<.5,q=dir?x+d:x-d;return {q:'Os pontos A'+g9P([x,y])+' e B(x, '+n(y)+') estão a '+d+' unidades um do outro, e B fica à '+(dir?'direita':'esquerda')+' de A. Quanto vale x?',a:'x = '+n(q),o:g9Et('x = '+n(q),[dir?x-d:x+d,d,-q,q+1,q-1].map(function(t){return 'x = '+n(t);})),s:[
    `<b>O que a questão pede:</b> ache a coluna x do ponto B.`,
    `<b>O que já sabemos:</b> A começa na coluna ${n(x)}. Os dois pontos têm altura ${n(y)}, por isso você só anda para o lado.`,
    `<b>A ideia:</b> a distância conta quantos espaços percorrer. A direção diz se os números aumentam ou diminuem. À ${dir?'direita eles aumentam':'esquerda eles diminuem'}.`,
    `<b>Calculando:</b> parta da coluna de A e ${dir?'some':'subtraia'} a distância. x = ${n(x)} ${dir?'+':'−'} ${d} = ${n(q)}.`,
    `<b>Conferindo:</b> volte pelo mesmo caminho. ${n(q)} ${dir?'−':'+'} ${d} = ${n(x)}. Você chega a A.`,
    `<b>Cuidado:</b> a coluna ${n(dir?x-d:x+d)} também fica a ${d} unidades de A, mas do lado oposto ao pedido.`
  ]};},
/* coordenada que falta, segmento inclinado */
function(){var t=g9Terno(r,8),x=r.i(-4,3),y=r.i(-3,3),k=y+t[1];return {q:'A distância entre A'+g9P([x,y])+' e B('+n(x+t[0])+', k) é '+t[2]+' unidades, e B está acima de A. Quanto vale k?',a:'k = '+n(k),o:g9Et('k = '+n(k),[t[1],y-t[1],y+t[2],k+1,k-1].map(function(v){return 'k = '+n(v);})),s:[
    `<b>O que a questão pede:</b> descubra k, a altura do ponto B.`,
    `<b>O que já sabemos:</b> a distância direta mede ${t[2]} unidades. B fica acima de A, que está na altura ${n(y)}.`,
    `<b>A ideia:</b> imagine um caminho para a direita e depois para cima. Ele forma um canto reto. Pelo teorema de Pitágoras, o quadrado da distância direta é a soma dos quadrados dos dois trechos.`,
    `<b>Na horizontal:</b> ${g9dif(x+t[0],x)} = ${t[0]}.`,
    `<b>Isolando a subida:</b> retire o quadrado do trecho conhecido. Subida² = ${t[2]}² − ${t[0]}² = ${t[2]**2} − ${t[0]**2} = ${t[1]**2}.`,
    `<b>Achando a subida:</b> ${t[1]} × ${t[1]} = ${t[1]**2}, então subimos ${t[1]}.`,
    `<b>Chegando a B:</b> k = ${n(y)} + ${t[1]} = ${n(k)}.`,
    `<b>Conferindo:</b> ${g9dif(k,y)} = ${t[1]}. A subida confere.`,
    `<b>Cuidado:</b> subtrair a subida colocaria B abaixo de A.`
  ]};}
]);}});

topic({id:'c27-ponto-medio',nome:'Ponto médio de um segmento',ano:'9º ano',area:'Geometria',
tags:'capítulo 27 geometria no plano cartesiano ponto médio coordenadas do ponto médio média das coordenadas segmento mediana centro diâmetro',
gen:function(r,i){
  var par=function(){var A=[r.i(-8,6),r.i(-8,6)],B;do{B=[A[0]+2*r.i(-5,5),A[1]+2*r.i(-5,5)];}while(B[0]===A[0]||B[1]===A[1]);return [A,B,[(A[0]+B[0])/2,(A[1]+B[1])/2]];};
  var erros=function(A,B,M){return g9Et('M'+g9P(M),[[A[0]+B[0],A[1]+B[1]],[(B[0]-A[0])/2,(B[1]-A[1])/2],[M[1],M[0]],[M[0]+1,M[1]],[M[0],M[1]-1],[M[0]-1,M[1]+1]].map(function(q){return 'M'+g9P(q);}));};
  var conta=function(A,B,M){return ['<b>Coluna:</b> ('+n(A[0])+' + '+p(B[0])+') ÷ 2 = '+n(A[0]+B[0])+' ÷ 2 = '+n(M[0])+'.','<b>Altura:</b> ('+n(A[1])+' + '+p(B[1])+') ÷ 2 = '+n(A[1]+B[1])+' ÷ 2 = '+n(M[1])+'.'];};
  var meio=function(A,B,M,pedido,ideia,fig='',aviso=''){var eixo=A[0]===B[0]?1:0;return [
    `<b>O que a questão pede:</b> ${pedido}`,
    `<b>O que já sabemos:</b> use os pontos ${g9P(A)} e ${g9P(B)}. Em cada par, x indica a coluna e y indica a altura.`,
    `<b>A ideia:</b> ${ideia} Para ficar a meio caminho em cada direção, faça a média dos dois valores. Some e divida por dois.`,
    ...conta(A,B,M),
    `<b>Juntando:</b> escreva a coluna antes da altura. Você chega a <b>M${g9P(M)}</b>.`,
    `<b>Conferindo:</b> na ${eixo?'altura':'coluna'}, do início até M, a mudança é ${g9dif(M[eixo],A[eixo])} = ${n(M[eixo]-A[eixo])}. No trecho seguinte, ${g9dif(B[eixo],M[eixo])} = ${n(B[eixo]-M[eixo])}.${fig}`,
    `<b>Cuidado:</b> ${aviso?aviso:'somar e parar aí dá o dobro de cada valor procurado. Divida as duas somas por 2.'}`
  ];};
  return mix(i,[
/* direto */
function(){var z=par();return {q:'Qual é o ponto médio M do segmento de extremos A'+g9P(z[0])+' e B'+g9P(z[1])+'?',a:'M'+g9P(z[2]),o:erros(z[0],z[1],z[2]),s:meio(...z,'localize o ponto médio M, que divide AB em duas partes iguais.','Os dois extremos têm o mesmo peso.')};},
/* no gráfico */
function(){var x=r.i(-5,-1),y=r.i(-5,3),A=[x,y],B=[x+2*r.i(2,4),y+2*r.p([-2,-1,1,2])],M=[(A[0]+B[0])/2,(A[1]+B[1])/2];return {q:'Quais são as coordenadas do ponto médio M do segmento AB da figura?'+g9Plano({S:[{a:A,b:B}],P:[{p:A,t:'A'},{p:B,t:'B'}],r:'Segmento AB no plano cartesiano'}),a:'M'+g9P(M),o:erros(A,B,M),s:meio(A,B,M,'ache o meio do traço entre A e B.','Leia cada ponto seguindo a grade até os eixos.',''+g9Plano({S:[{a:A,b:B}],P:[{p:A,t:'A'},{p:B,t:'B'},{p:M,t:'M',c:G9_VD}],m:230}))};},
/* segmento horizontal ou vertical */
function(){var hz=r.f()<.5,k=r.nz(-7,7),a=r.i(-9,2),b=a+2*r.i(2,6),A=hz?[a,k]:[k,a],B=hz?[b,k]:[k,b],M=hz?[(a+b)/2,k]:[k,(a+b)/2];return {q:'O segmento '+(hz?'horizontal':'vertical')+' AB tem extremos A'+g9P(A)+' e B'+g9P(B)+'. Qual é o seu ponto médio?',a:'M'+g9P(M),o:g9Et('M'+g9P(M),[hz?[(b-a)/2,k]:[k,(b-a)/2],[M[1],M[0]],hz?[a+b,k]:[k,a+b],[M[0]+1,M[1]],[M[0],M[1]+1]].map(function(q){return 'M'+g9P(q);})),s:meio(A,B,M,'ache o ponto que divide AB em duas partes iguais.',hz?'A altura se mantém porque o traço fica deitado.':'A coluna se mantém porque o traço fica em pé.','','metade do comprimento indica quanto andar a partir de A. Lembre de considerar a posição inicial.')};},
/* com meio */
function(){var A=[r.i(-7,6),r.i(-7,6)],B;do{B=[r.i(-7,8),r.i(-7,8)];}while((A[0]+B[0])%2===0||A[1]===B[1]);var M=[(A[0]+B[0])/2,(A[1]+B[1])/2];return {q:'Encontre o ponto médio M do segmento de extremos A'+g9P(A)+' e B'+g9P(B)+'.',a:'M'+g9P(M),o:erros(A,B,M),s:meio(A,B,M,'ache o ponto que fica exatamente no meio de AB.','O meio pode cair entre duas marcas da grade.','','não arredonde a metade de uma soma ímpar. A vírgula marca a parte decimal e o ponto e vírgula separa as coordenadas.')};},
/* achar a outra ponta */
function(){var z=par(),A=z[0],B=z[1],M=z[2],f=function(q){return 'B'+g9P(q);};return {q:'M'+g9P(M)+' é o ponto médio do segmento AB, e A é o ponto '+g9P(A)+'. Quais são as coordenadas de B?',a:f(B),o:g9Et(f(B),[[(A[0]+M[0])/2,(A[1]+M[1])/2],[M[0]+A[0],M[1]+A[1]],[M[0]-A[0],M[1]-A[1]],[B[1],B[0]],[B[0]+1,B[1]]].map(f)),s:[
    `<b>O que a questão pede:</b> descubra a outra ponta B do segmento.`,
    `<b>O que já sabemos:</b> você conhece A${g9P(A)} e o meio M${g9P(M)}. O primeiro número é a coluna e o segundo, a altura.`,
    `<b>A ideia:</b> de A até M você percorre metade do caminho. Repita o mesmo movimento a partir de M para completar o segmento.`,
    `<b>Na coluna:</b> ${g9dif(M[0],A[0])} = ${n(M[0]-A[0])}. Repita a mudança: ${n(M[0])} + ${p(M[0]-A[0])} = ${n(B[0])}.`,
    `<b>Na altura:</b> ${g9dif(M[1],A[1])} = ${n(M[1]-A[1])}. Repita: ${n(M[1])} + ${p(M[1]-A[1])} = ${n(B[1])}.`,
    `<b>Conferindo:</b> com B${g9P(B)}, confira se as médias devolvem M.`,
    ...conta(A,B,M),
    `<b>Cuidado:</b> a média de A e M daria um ponto antes de M. B fica depois dele.`
  ]};},
/* problema */
function(){var z=par(),T='A'+g9P(z[0]),U='B'+g9P(z[1]),L=r.p(['Num mapa quadriculado, Ana está em '+T+' e Bruno está em '+U+'. Eles combinaram de se encontrar exatamente no meio do caminho em linha reta. Em que ponto vão se encontrar?','Um cabo reto liga uma torre em '+T+' a outra em '+U+'. Uma antena vai ser presa exatamente no meio do cabo. Em que ponto do mapa ela fica?','Uma estrada reta vai da casa de Lia, em '+T+', até a casa de Caio, em '+U+'. Uma parada de ônibus fica exatamente no meio. Em que ponto do mapa ela está?']);return {q:L,a:'M'+g9P(z[2]),o:erros(z[0],z[1],z[2]),s:meio(...z,'localize no mapa o meio do caminho em linha reta.','O ponto precisa ficar à mesma distância de A e de B.')};},
/* encontro das diagonais do retângulo */
function(){var x=r.i(-6,0),y=r.i(-6,0),b=2*r.i(2,5),h=2*r.i(1,4),V=[[x,y],[x+b,y],[x+b,y+h],[x,y+h]],M=[x+b/2,y+h/2];return {q:'O retângulo ABCD tem vértices '+g9Lista(V)+'. Em que ponto as diagonais se cruzam?',a:'M'+g9P(M),o:g9Et('M'+g9P(M),[[b/2,h/2],[M[1],M[0]],[x+b,y+h],[M[0]+1,M[1]],[M[0],M[1]+1]].map(function(q){return 'M'+g9P(q);})),s:meio(V[0],V[2],M,'ache o cruzamento das diagonais, os traços que ligam cantos opostos.','No retângulo, cada diagonal corta a outra ao meio. Use AC.',g9Plano({G:V,S:[{a:V[0],b:V[2],c:G9_LA,w:1.8},{a:V[1],b:V[3],c:G9_LA,w:1.8}],P:g9Let(V),m:230}),'usar A e B dá o meio de um lado. Para chegar ao centro, escolha cantos opostos.')};},
/* centro da circunferência */
function(){var z=par(),f=function(q){return g9P(q);};return {q:'Um diâmetro de uma circunferência tem extremos A'+g9P(z[0])+' e B'+g9P(z[1])+'. Qual é o centro dessa circunferência?',a:f(z[2]),o:erros(z[0],z[1],z[2]).map(function(t){return t.slice(1);}),s:meio(...z,'ache o centro da circunferência.','O diâmetro liga duas pontas da circunferência passando pelo centro. Cada metade mede um raio.','','metade do comprimento do diâmetro dá o raio. Para localizar o centro, você precisa de duas coordenadas.')};},
/* coordenada que falta */
function(){var z=par(),A=z[0],B=z[1],M=z[2],k=B[1],f=function(v){return 'k = '+n(v);};return {q:'O ponto M'+g9P(M)+' é o ponto médio do segmento de extremos A'+g9P(A)+' e B('+n(B[0])+', k). Quanto vale k?',a:f(k),o:g9Et(f(k),[(A[1]+M[1])/2,M[1]-A[1],M[1]+A[1],k+2,k-2,k+1].map(f)),s:[
    `<b>O que a questão pede:</b> descubra k, a altura de B.`,
    `<b>O que já sabemos:</b> a altura de A é ${n(A[1])} e a do meio M é ${n(M[1])}. As alturas são os segundos números dos pares.`,
    `<b>A ideia:</b> a altura do meio é a média das duas alturas. Se você dobrar essa média, recupera a soma das alturas das pontas.`,
    `<b>Recuperando a soma:</b> 2 × ${p(M[1])} = ${n(2*M[1])}.`,
    `<b>Retirando a parte de A:</b> k = ${g9dif(2*M[1],A[1])} = ${n(k)}.`,
    `<b>Conferindo:</b> refaça a média. (${n(A[1])} + ${p(k)}) ÷ 2 = ${n(A[1]+k)} ÷ 2 = ${n(M[1])}.`,
    `<b>Cuidado:</b> calcular a média de A e M dá a altura de um ponto entre eles. B fica além de M.`
  ]};},
/* mediana */
function(){var t=g9Terno(r,8),bx=r.i(1,4),by=r.i(0,3),A=[r.i(-4,1),r.i(-4,1)],M=[A[0]+t[0],A[1]+t[1]],B=[M[0]-bx,M[1]+by],C=[M[0]+bx,M[1]-by];return {q:'No triângulo de vértices '+g9Lista([A,B,C])+', M é o ponto médio de BC. Quanto mede a mediana AM, em unidades (u)?',a:g9u(t[2]),o:g9Er(t[2],[t[0]+t[1],Math.abs(t[0]-t[1]),t[2]+2],g9u,1),s:[
    `<b>O que a questão pede:</b> meça a mediana, o traço de A até o meio do lado BC.`,
    `<b>O que já sabemos:</b> use B${g9P(B)} e C${g9P(C)} para localizar M.`,
    `<b>A ideia:</b> faça a média de cada par de coordenadas. Depois use Pitágoras, que soma os quadrados dos caminhos horizontal e vertical para obter o quadrado da distância direta.`,
    ...conta(B,C,M),
    `<b>Para o lado:</b> ${g9dif(M[0],A[0])} = ${t[0]}.`,
    `<b>Para cima:</b> ${g9dif(M[1],A[1])} = ${t[1]}.`,
    `<b>Distância:</b> AM² = ${t[0]}² + ${t[1]}² = ${t[0]**2} + ${t[1]**2} = ${t[2]**2}.`,
    `<b>Conferindo:</b> AM mede ${t[2]} u, pois ${t[2]} × ${t[2]} = ${t[2]**2}.`,
    `<b>Cuidado:</b> somar os dois deslocamentos mede um caminho dobrado, mais longo que AM.`
  ]};},
/* quatro partes iguais */
function(){var A=[r.i(-7,2),r.i(-7,2)],e=[r.nz(-2,2),r.nz(-2,2)],B=[A[0]+4*e[0],A[1]+4*e[1]],M=[A[0]+2*e[0],A[1]+2*e[1]],N=[A[0]+e[0],A[1]+e[1]],f=function(q){return 'N'+g9P(q);};return {q:'M é o ponto médio do segmento de extremos A'+g9P(A)+' e B'+g9P(B)+', e N é o ponto médio de AM. Quais são as coordenadas de N?',a:f(N),o:g9Et(f(N),[M,[A[0]+3*e[0],A[1]+3*e[1]],[N[1],N[0]],[N[0]+1,N[1]],[N[0],N[1]+1]].map(f)),s:[
    `<b>O que a questão pede:</b> encontre N, o meio do trecho AM.`,
    `<b>O que já sabemos:</b> A${g9P(A)} e B${g9P(B)} são as pontas. M fica no meio delas.`,
    `<b>A ideia:</b> para dividir um trecho ao meio, faça a média das colunas e a das alturas. Repita com o trecho menor.`,
    `<b>Localizando M:</b> use A e B.`,
    ...conta(A,B,M),
    `<b>Localizando N:</b> agora use A e M${g9P(M)}.`,
    ...conta(A,M,N),
    `<b>Conferindo:</b> em N${g9P(N)}, a mudança de coluna desde A é ${g9dif(N[0],A[0])} = ${n(e[0])}. Até M falta a mesma mudança, ${g9dif(M[0],N[0])} = ${n(e[0])}.`,
    `<b>Cuidado:</b> parar em M divide o percurso em duas partes. N fica a um quarto do caminho desde A.`
  ]};}
]);}});

topic({id:'c27-perimetro-area',nome:'Perímetro e área no plano cartesiano',ano:'9º ano',area:'Geometria',
tags:'capítulo 27 geometria no plano cartesiano perímetro área polígonos triângulo quadrado retângulo losango trapézio figuras compostas',
gen:function(r,i){
  var fig=function(V,ex){return g9Plano(Object.assign({G:V,P:g9Let(V),r:'Polígono no plano cartesiano com vértices '+g9Lista(V)},ex||{}));};
  var o0=function(){return [r.i(-5,0),r.i(-5,0)];};
  return mix(i,[
/* área do retângulo */
function(){var o=o0(),b=r.i(3,8),h=r.i(2,7);if(b===h)h=b-1;var V=[o,[o[0]+b,o[1]],[o[0]+b,o[1]+h],[o[0],o[1]+h]];return {q:'Qual é a área do retângulo ABCD da figura, em unidades de área (u²)?'+fig(V),a:g9u2(b*h),o:g9Er(b*h,[2*(b+h),b+h,b*h/2],g9u2,b),s:[
    `<b>O que a questão pede:</b> ache a área, o espaço dentro do retângulo.`,
    `<b>O que já sabemos:</b> cada quadradinho de lado 1 cobre uma unidade de área (u²). A primeira coordenada indica a coluna e a segunda, a altura.`,
    `<b>A ideia:</b> subtraia as colunas para contar quantos quadradinhos cabem numa fileira. Subtraia as alturas para contar as fileiras. Multiplique para contar todos de uma vez.`,
    `<b>Largura:</b> ${'AB = '+g9dif(V[1][0],V[0][0])+' = '+b+' u.'}`,
    `<b>Altura:</b> ${'BC = '+g9dif(V[2][1],V[1][1])+' = '+h+' u.'}`,
    `<b>Contando:</b> ${'Área = base × altura = '+b+' × '+h+' = '+b*h+' u².'}`,
    `<b>Conferindo:</b> divida pelo número de fileiras. ${b*h} ÷ ${h} = ${b} por fileira.`,
    `<b>Cuidado:</b> somar os lados mede o contorno, em u. Aqui você precisa preencher o interior.`
  ]};},
/* perímetro do retângulo */
function(){var o=o0(),b=r.i(3,9),h=r.i(2,8);if(b===h)b++;var V=[o,[o[0]+b,o[1]],[o[0]+b,o[1]+h],[o[0],o[1]+h]];return {q:'Um retângulo tem vértices '+g9Lista(V)+'. Qual é o seu perímetro, em unidades (u)?',a:g9u(2*(b+h)),o:g9Er(2*(b+h),[b*h,b+h,2*b+h],g9u,2),s:[
    `<b>O que a questão pede:</b> calcule o perímetro, a distância de uma volta completa.`,
    `<b>O que já sabemos:</b> o primeiro número de cada ponto indica a coluna. O segundo indica a altura. Os lados opostos têm comprimentos iguais.`,
    `<b>A ideia:</b> subtraia as colunas em AB e as alturas em BC. Como você passa duas vezes por cada medida, some os quatro trechos.`,
    `<b>Largura:</b> ${'AB = '+g9dif(V[1][0],V[0][0])+' = '+b+' u.'}`,
    `<b>Altura:</b> ${'BC = '+g9dif(V[2][1],V[1][1])+' = '+h+' u.'}`,
    `<b>Volta completa:</b> ${'Perímetro = '+b+' + '+h+' + '+b+' + '+h+' = '+2*(b+h)+' u.'}`,
    `<b>Conferindo:</b> meia volta mede ${b} + ${h} = ${b+h} u. Dobrando, 2 × ${b+h} = ${2*(b+h)} u.`,
    `<b>Cuidado:</b> multiplicar largura por altura mede o interior do retângulo. Para dar a volta, siga apenas a borda.`
  ]};},
/* área do triângulo */
function(){var o=o0(),b=r.i(3,8),h=r.i(2,7),t=r.i(0,b),V=[o,[o[0]+b,o[1]],[o[0]+t,o[1]+h]];return {q:'Qual é a área do triângulo ABC da figura, em unidades de área (u²)?'+fig(V,{S:t>0&&t<b?[{a:V[2],b:[o[0]+t,o[1]],c:G9_LA,d:1,w:2}]:[]}),a:g9u2(b*h/2),o:g9Er(b*h/2,[b*h,b+h,b*h/2+b],g9u2,1),s:[
    `<b>O que a questão pede:</b> calcule a área, o espaço ocupado pelo triângulo.`,
    `<b>O que já sabemos:</b> a base AB fica deitada. O primeiro número de cada ponto dá a coluna e o segundo dá a altura.`,
    `<b>A ideia:</b> imagine uma cópia girada do triângulo. Juntas, as duas peças formam uma figura de lados opostos paralelos, com área igual à base vezes a altura. Divida por dois para ficar com uma peça.`,
    `<b>Base:</b> ${g9dif(V[1][0],o[0])} = ${b} u.`,
    `<b>Altura:</b> ${g9dif(V[2][1],o[1])} = ${h} u.`,
    `<b>Duas peças:</b> ${b} × ${h} = ${b*h} u².`,
    `<b>Uma peça:</b> ${b*h} ÷ 2 = ${n(b*h/2)} u².`,
    `<b>Conferindo:</b> ${n(b*h/2)} × 2 = ${b*h}.`,
    `<b>Cuidado:</b> use a distância vertical até a linha da base. Um lado inclinado daria uma medida maior.`
  ]};},
/* perímetro do triângulo retângulo */
function(){var o=o0(),t=g9Terno(r,12),V=[o,[o[0]+t[0],o[1]],[o[0],o[1]+t[1]]];return {q:'Um triângulo tem vértices '+g9Lista(V)+'. Qual é o seu perímetro, em unidades (u)?',a:g9u(t[0]+t[1]+t[2]),o:g9Er(t[0]+t[1]+t[2],[t[0]+t[1],2*(t[0]+t[1]),t[0]*t[1]/2],g9u,2),s:[
    `<b>O que a questão pede:</b> meça o perímetro, uma volta pelos três lados.`,
    `<b>O que já sabemos:</b> AB fica deitado e AC fica em pé. Eles formam um ângulo reto, como o canto de uma folha.`,
    `<b>A ideia:</b> pelo teorema de Pitágoras, o quadrado do lado inclinado é a soma dos quadrados dos outros dois. Depois de achar esse lado, some os três comprimentos.`,
    `<b>Base:</b> ${g9dif(V[1][0],o[0])} = ${t[0]} u.`,
    `<b>Altura:</b> ${g9dif(V[2][1],o[1])} = ${t[1]} u.`,
    `<b>Lado inclinado:</b> BC² = ${t[0]}² + ${t[1]}² = ${t[0]**2} + ${t[1]**2} = ${t[2]**2}. Logo BC = ${t[2]} u.`,
    `<b>Somando:</b> ${t[0]} + ${t[1]} = ${t[0]+t[1]}. Com BC, ${t[0]+t[1]} + ${t[2]} = ${t[0]+t[1]+t[2]} u.`,
    `<b>Conferindo:</b> BC é o maior lado, como deve ser em frente ao ângulo reto.`,
    `<b>Cuidado:</b> usar BC² no lugar de BC mistura quadrados e comprimentos.`
  ]};},
/* área do losango */
function(){var c=[r.i(-2,3),r.i(-2,3)],a=r.i(2,5),b=r.i(1,5);if(a===b)b=a===2?3:a-1;var V=[[c[0]-a,c[1]],[c[0],c[1]-b],[c[0]+a,c[1]],[c[0],c[1]+b]];return {q:'Qual é a área do losango ABCD da figura, em unidades de área (u²)?'+fig(V,{S:[{a:V[0],b:V[2],c:G9_LA,d:1,w:1.8},{a:V[1],b:V[3],c:G9_LA,d:1,w:1.8}]}),a:g9u2(2*a*b),o:g9Er(2*a*b,[4*a*b,2*(a+b),a*b],g9u2,2),s:[
    `<b>O que a questão pede:</b> ache a área, o espaço dentro do losango.`,
    `<b>O que já sabemos:</b> as diagonais são os traços entre cantos opostos. AC fica deitada e BD fica em pé.`,
    `<b>A ideia:</b> imagine um retângulo que encosta nas quatro pontas do losango. Os quatro triângulos que sobram nos cantos cobrem juntos a mesma área que o losango. Por isso usamos metade do retângulo.`,
    `<b>Largura:</b> ${g9dif(V[2][0],V[0][0])} = ${2*a} u.`,
    `<b>Altura:</b> ${g9dif(V[3][1],V[1][1])} = ${2*b} u.`,
    `<b>Retângulo:</b> ${2*a} × ${2*b} = ${4*a*b} u².`,
    `<b>Losango:</b> ${4*a*b} ÷ 2 = ${2*a*b} u².`,
    `<b>Conferindo:</b> ${2*a*b} × 2 = ${4*a*b} u².`,
    `<b>Cuidado:</b> usar apenas a distância do centro até uma ponta corta a diagonal ao meio outra vez.`
  ]};},
/* área do trapézio */
function(){var o=o0(),B=r.i(5,8),b=r.i(2,B-2),h=r.i(2,6),t=r.i(0,B-b),V=[o,[o[0]+B,o[1]],[o[0]+t+b,o[1]+h],[o[0]+t,o[1]+h]];return {q:'Qual é a área do trapézio ABCD da figura, em unidades de área (u²)?'+fig(V),a:g9u2((B+b)*h/2),o:g9Er((B+b)*h/2,[(B+b)*h,B*h,b*h],g9u2,1),s:[
    `<b>O que a questão pede:</b> meça a área, o espaço dentro do trapézio.`,
    `<b>O que já sabemos:</b> as bases são os dois lados paralelos, que ficam deitados. A altura mede a separação vertical entre eles.`,
    `<b>A ideia:</b> encaixe uma cópia girada ao lado do trapézio. A nova base soma as duas bases e a altura continua igual. Multiplique essas medidas e divida por dois para separar as cópias.`,
    `<b>Base maior:</b> ${g9dif(V[1][0],o[0])} = ${B} u.`,
    `<b>Base menor:</b> ${g9dif(V[2][0],V[3][0])} = ${b} u.`,
    `<b>Altura:</b> ${g9dif(V[2][1],o[1])} = ${h} u.`,
    `<b>Somando:</b> ${B} + ${b} = ${B+b} u.`,
    `<b>Duas peças:</b> ${B+b} × ${h} = ${(B+b)*h} u².`,
    `<b>Uma peça:</b> ${(B+b)*h} ÷ 2 = ${n((B+b)*h/2)} u².`,
    `<b>Conferindo:</b> o resultado fica entre ${b} × ${h} = ${b*h} e ${B} × ${h} = ${B*h}.`,
    `<b>Cuidado:</b> usar só a base maior inclui espaço fora do trapézio.`
  ]};},
/* figura composta em L */
function(){var o=o0(),b=r.i(5,8),h=r.i(4,7),c=r.i(2,b-2),e=r.i(2,h-2),V=[o,[o[0]+b,o[1]],[o[0]+b,o[1]+e],[o[0]+c,o[1]+e],[o[0]+c,o[1]+h],[o[0],o[1]+h]],S=b*e+c*(h-e);return {q:'Qual é a área da figura em forma de L, em unidades de área (u²)?'+fig(V),a:g9u2(S),o:g9Er(S,[b*h,2*(b+h),b*e+c*h,S-c],g9u2,2),s:[
    `<b>O que a questão pede:</b> meça a área ocupada pelo L.`,
    `<b>O que já sabemos:</b> conte os espaços entre as linhas da grade. A figura tem largura total ${b} e altura total ${h}.`,
    `<b>A ideia:</b> em cada retângulo, multiplique a quantidade de quadradinhos por fileira pelo número de fileiras. Some as partes que não se sobrepõem.`,
    `<b>Dividindo:</b> prolongue CD até a borda esquerda.`,
    `<b>Parte inferior:</b> ${b} × ${e} = ${b*e} u².`,
    `<b>Altura restante:</b> ${h} − ${e} = ${h-e} u.`,
    `<b>Parte superior:</b> ${c} × ${h-e} = ${c*(h-e)} u².`,
    `<b>Somando:</b> ${b*e} + ${c*(h-e)} = ${S} u².`,
    `<b>Conferindo:</b> o retângulo inteiro mede ${b} × ${h} = ${b*h} u². O L ocupa menos.`,
    `<b>Cuidado:</b> usar a altura total também na parte superior contaria duas vezes o canto de baixo.`
  ]};},
/* casinha: retângulo + triângulo */
function(){var o=o0(),b=2*r.i(2,4),h=r.i(2,4),t=r.i(1,3),V=[o,[o[0]+b,o[1]],[o[0]+b,o[1]+h],[o[0]+b/2,o[1]+h+t],[o[0],o[1]+h]],S=b*h+b*t/2;return {q:'Qual é a área da figura (um retângulo com um triângulo em cima), em unidades de área (u²)?'+fig(V,{S:[{a:V[4],b:V[2],c:G9_LA,d:1,w:1.8}]}),a:g9u2(S),o:g9Er(S,[b*h+b*t,b*h,b*(h+t)/2],g9u2,2),s:[
    `<b>O que a questão pede:</b> ache a área da figura em forma de casa.`,
    `<b>O que já sabemos:</b> a parede é um retângulo e o telhado é um triângulo. Conte os espaços na grade para medir as duas partes.`,
    `<b>A ideia:</b> a largura é a mesma. No retângulo, cada fileira ocupa a largura inteira. O triângulo ocupa metade de um retângulo de mesma base e altura.`,
    `<b>Parede:</b> ${b} × ${h} = ${b*h} u².`,
    `<b>Retângulo do telhado:</b> ${b} × ${t} = ${b*t} u².`,
    `<b>Telhado:</b> ${b*t} ÷ 2 = ${b*t/2} u².`,
    `<b>Somando:</b> ${b*h} + ${b*t/2} = ${S} u².`,
    `<b>Conferindo:</b> retire a parede. ${S} − ${b*h} = ${b*t/2} u².`,
    `<b>Cuidado:</b> a altura do telhado começa no topo da parede. Medir desde o chão inclui parte da casa de novo.`
  ]};},
/* quadrado reto: área ou perímetro */
function(){var o=o0(),L=r.i(3,9),V=[o,[o[0]+L,o[1]],[o[0]+L,o[1]+L],[o[0],o[1]+L]],ar=r.f()<.5;return ar?{q:'Um quadrado tem vértices '+g9Lista(V)+'. Qual é a sua área, em unidades de área (u²)?',a:g9u2(L*L),o:g9Er(L*L,[4*L,2*L,L*L*2],g9u2,L),s:[
    `<b>O que a questão pede:</b> calcule a área, o espaço dentro do quadrado.`,
    `<b>O que já sabemos:</b> A e B estão na mesma altura. A diferença entre as colunas dá o comprimento de AB.`,
    `<b>A ideia:</b> os quatro lados são iguais. Se você imaginar a figura coberta de quadradinhos, há tantos quadradinhos em cada fileira quanto fileiras. Multiplique esses dois números.`,
    `<b>Medindo:</b> ${'AB = '+g9dif(V[1][0],o[0])+' = '+L+' u.'}`,
    `<b>Cobrindo:</b> ${'Área = lado² = '+L+' × '+L+' = '+L*L+' u².'}`,
    `<b>Conferindo:</b> ${L*L} ÷ ${L} = ${L} quadradinhos em cada fileira.`,
    `<b>Cuidado:</b> quatro vezes o lado mede a volta em unidades de comprimento. A área é medida em unidades quadradas (u²).`
  ]}
  :{q:'Um quadrado tem vértices '+g9Lista(V)+'. Qual é o seu perímetro, em unidades (u)?',a:g9u(4*L),o:g9Er(4*L,[L*L,2*L,3*L],g9u,L),s:[
    `<b>O que a questão pede:</b> calcule o perímetro, a medida de uma volta no quadrado.`,
    `<b>O que já sabemos:</b> AB é um lado deitado. Para medir esse trecho, compare os primeiros números dos pontos, que indicam as colunas.`,
    `<b>A ideia:</b> como todos os lados têm o mesmo comprimento, basta medir um deles e repetir a medida quatro vezes. Multiplicar por quatro faz essa soma de uma vez.`,
    `<b>Medindo:</b> ${'AB = '+g9dif(V[1][0],o[0])+' = '+L+' u.'}`,
    `<b>Completando a volta:</b> ${'Perímetro = 4 × '+L+' = '+4*L+' u.'}`,
    `<b>Conferindo:</b> dois lados medem ${L} + ${L} = ${2*L}. Mais dois dão ${2*L} + ${2*L} = ${4*L} u.`,
    `<b>Cuidado:</b> lado vezes lado calcula a área, em unidades quadradas.`
  ]};},
/* perímetro do losango */
function(){var t=r.p([[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13]]),c=[r.i(-2,2),r.i(-2,2)],V=[[c[0]-t[0],c[1]],[c[0],c[1]-t[1]],[c[0]+t[0],c[1]],[c[0],c[1]+t[1]]];return {q:'Um losango tem vértices '+g9Lista(V)+'. Qual é o seu perímetro, em unidades (u)?',a:g9u(4*t[2]),o:g9Er(4*t[2],[4*(t[0]+t[1]),2*t[0]*t[1],2*t[0]+2*t[1]],g9u,4),s:[
    `<b>O que a questão pede:</b> calcule o perímetro, a medida do contorno do losango.`,
    `<b>O que já sabemos:</b> os quatro lados são iguais. Para ir de A até B, você avança ${t[0]} na horizontal e desce ${t[1]} na vertical.`,
    `<b>A ideia:</b> esses movimentos formam um canto reto. Pelo teorema de Pitágoras, o quadrado do lado direto é a soma dos quadrados dos dois movimentos.`,
    `<b>Elevando ao quadrado:</b> AB² = ${t[0]}² + ${t[1]}² = ${t[0]**2} + ${t[1]**2} = ${t[2]**2}.`,
    `<b>Medindo AB:</b> ${t[2]} × ${t[2]} = ${t[2]**2}, logo AB mede ${t[2]} u.`,
    `<b>Volta completa:</b> 4 × ${t[2]} = ${4*t[2]} u.`,
    `<b>Conferindo:</b> ${4*t[2]} ÷ 4 = ${t[2]} u por lado.`,
    `<b>Cuidado:</b> somar os dois movimentos mede um caminho com curva, maior que AB.`
  ]};},
/* perímetro do triângulo isósceles */
function(){var t=r.p([[3,4,5],[4,3,5],[6,8,10],[5,12,13]]),o=o0(),V=[o,[o[0]+2*t[0],o[1]],[o[0]+t[0],o[1]+t[1]]],P=2*t[0]+2*t[2];return {q:'Qual é o perímetro do triângulo de vértices '+g9Lista(V)+', em unidades (u)?',a:g9u(P),o:g9Er(P,[2*t[0]+2*t[1],t[0]*t[1],3*t[2],2*t[0]+t[2]],g9u,2),s:[
    `<b>O que a questão pede:</b> meça o perímetro, a soma dos três lados.`,
    `<b>O que já sabemos:</b> C fica sobre o meio da base AB. Por isso os lados inclinados AC e BC são iguais. Esse triângulo é isósceles.`,
    `<b>A ideia:</b> de A até C, conte os espaços para o lado e para cima. Pelo teorema de Pitágoras, some os quadrados desses movimentos para obter AC².`,
    `<b>Base:</b> ${g9dif(V[1][0],o[0])} = ${2*t[0]} u.`,
    `<b>Lado inclinado:</b> AC² = ${t[0]}² + ${t[1]}² = ${t[0]**2} + ${t[1]**2} = ${t[2]**2}. Logo AC mede ${t[2]} u.`,
    `<b>Dois lados iguais:</b> ${t[2]} + ${t[2]} = ${2*t[2]} u.`,
    `<b>Somando a base:</b> ${2*t[2]} + ${2*t[0]} = ${P} u.`,
    `<b>Conferindo:</b> retire a base. ${P} − ${2*t[0]} = ${2*t[2]} u.`,
    `<b>Cuidado:</b> a altura passa por dentro do triângulo e não entra na volta.`
  ]};},
/* quadrado inclinado */
function(){var a=r.i(1,4),b=r.i(1,4);if(a===b)b=a===4?1:a+1;var o=[r.i(-3,1)+b-2,r.i(-4,0)],V=[o,[o[0]+a,o[1]+b],[o[0]+a-b,o[1]+a+b],[o[0]-b,o[1]+a]],S=a*a+b*b;return {q:'O quadrado ABCD da figura está inclinado. Qual é a sua área, em unidades de área (u²)?'+fig(V),a:g9u2(S),o:g9Er(S,[(a+b)*(a+b),a*b,2*(a+b)],g9u2,1),s:[
    `<b>O que a questão pede:</b> ache a área, o espaço dentro do quadrado inclinado.`,
    `<b>O que já sabemos:</b> AB é um lado. Para medir o deslocamento lateral, compare as colunas. Para o vertical, compare as alturas.`,
    `<b>A ideia:</b> esses movimentos formam um canto reto. Pelo teorema de Pitágoras, a soma dos quadrados deles dá o quadrado do lado. Isso já é a área, pois ela vale lado vezes lado.`,
    `<b>Movimentos:</b> ${'Lado AB: anda '+a+' no x e '+b+' no y.'}`,
    `<b>Calculando:</b> ${'Pitágoras: AB² = '+a+'² + '+b+'² = '+a*a+' + '+b*b+' = '+S+'.'}`,
    `<b>Interpretando:</b> ${'A área do quadrado é lado², e o lado² já é '+S+'. Área = '+S+' u². Nem precisa tirar a raiz!'}`,
    `<b>Conferindo:</b> retire uma parcela. ${S} − ${a*a} = ${b*b}, o quadrado do segundo movimento.`,
    `<b>Cuidado:</b> multiplicar os dois deslocamentos mediria um retângulo com lados deitados e em pé.`
  ]};},
/* terreno com escala */
function(){var o=o0(),b=r.i(3,7),h=r.i(2,6),e=r.p([2,5,10]),V=[o,[o[0]+b,o[1]],[o[0]+b,o[1]+h],[o[0],o[1]+h]],f=function(x){return n(x)+' m²';};return {q:'A planta de um terreno retangular foi feita no plano cartesiano com vértices '+g9Lista(V)+'. Cada unidade do plano vale '+e+' m. Qual é a área real do terreno?',a:f(b*h*e*e),o:g9Er(b*h*e*e,[b*h*e,b*h,2*(b+h)*e],f,b*e),s:[
    `<b>O que a questão pede:</b> calcule a área real do terreno em metros quadrados.`,
    `<b>O que já sabemos:</b> cada espaço da grade representa ${e} metros. O primeiro número de cada ponto marca a coluna e o segundo, a altura.`,
    `<b>A ideia:</b> meça os lados no desenho e multiplique cada um pela escala, a quantidade de metros por espaço. Depois multiplique os lados reais para contar os quadrados de um metro de lado.`,
    `<b>Largura:</b> ${g9dif(V[1][0],o[0])} = ${b} espaços. ${b} × ${e} = ${b*e} m.`,
    `<b>Altura:</b> ${g9dif(V[2][1],o[1])} = ${h} espaços. ${h} × ${e} = ${h*e} m.`,
    `<b>Área:</b> ${b*e} × ${h*e} = ${f(b*h*e*e)}.`,
    `<b>Conferindo:</b> ${n(b*h*e*e)} ÷ ${b*e} = ${h*e} m.`,
    `<b>Cuidado:</b> multiplicar a área desenhada pela escala só uma vez deixa uma das direções sem conversão.`
  ]};}
]);}});

topic({id:'c27-escalas',nome:'Escalas: medidas no desenho e medidas reais',ano:'9º ano',area:'Geometria',
tags:'capítulo 27 geometria no plano cartesiano escala mapa planta maquete medida real medida no desenho ampliação redução proporção',
gen:function(r,i){
  var es=function(x){return '1 : '+(x>=1000?String(x).replace(/\B(?=(\d{3})+(?!\d))/g,'.'):x);},cm=function(x){return n(x)+' cm';},m=function(x){return n(x)+' m';},km=function(x){return n(x)+' km';};
  return mix(i,[
/* mapa → real */
function(){var E=r.p([[50000,.5],[100000,1],[200000,2],[500000,5],[1000000,10],[2000000,20]]),d=r.i(2,12),R_=d*E[1];return {q:'Num mapa com escala '+es(E[0])+', a distância entre duas cidades é de '+d+' cm. Qual é a distância real?',a:km(R_),o:g9Er(R_,[R_*10,R_/10,R_*100],km,1),s:[
    `<b>O que a questão pede:</b> ache a distância real entre as cidades em quilômetros.`,
    `<b>O que já sabemos:</b> na escala ${es(E[0])}, cada centímetro no papel representa ${n(E[0])} cm reais.`,
    `<b>A ideia:</b> primeiro descubra quantos quilômetros cabem em um centímetro do mapa. Como 1 km tem 1.000 m e cada metro tem 100 cm, um quilômetro tem 1.000 × 100 = 100.000 cm.`,
    `<b>Convertendo:</b> ${n(E[0])} ÷ 100.000 = ${km(E[1])}.`,
    `<b>Medindo o percurso:</b> repita essa distância pelos ${d} cm do mapa. ${d} × ${n(E[1])} = ${km(R_)}.`,
    `<b>Conferindo:</b> ${n(R_)} ÷ ${d} = ${km(E[1])} por centímetro.`,
    `<b>Cuidado:</b> dividir por 100 leva só até metros. Ainda faltaria dividir por 1.000.`
  ]};},
/* real → desenho */
function(){var E=r.p([20,50,100,200]),d=r.i(3,15),R_=d*E/100;return {q:'Uma parede de '+m(R_)+' vai ser desenhada numa planta com escala '+es(E)+'. Qual será o comprimento dela no desenho?',a:cm(d),o:g9Er(d,[R_*E/10,d*10,d/10],cm,1),s:[
    `<b>O que a questão pede:</b> descubra quanto a parede vai medir na planta.`,
    `<b>O que já sabemos:</b> a parede mede ${m(R_)}. A escala ${es(E)} indica que cada centímetro desenhado representa ${E} cm reais.`,
    `<b>A ideia:</b> para descobrir quantos desses grupos cabem na parede, transforme metros em centímetros e divida pelo tamanho de cada grupo.`,
    `<b>Em centímetros:</b> cada metro tem 100 cm. ${n(R_)} × 100 = ${n(R_*100)} cm.`,
    `<b>Na planta:</b> ${n(R_*100)} ÷ ${E} = ${d} cm.`,
    `<b>Conferindo:</b> volte à medida real. ${d} × ${E} = ${n(R_*100)} cm.`,
    `<b>Cuidado:</b> multiplicar pela escala ampliaria a parede, mas a planta é uma redução.`
  ]};},
/* achar a escala */
function(){var E=r.p([25,50,100,200,250,500]),d=r.p([2,4,5,6,8,10]),R_=d*E/100;return {q:'Num desenho, um muro de '+m(R_)+' aparece com '+d+' cm. Qual é a escala do desenho?',a:es(E),o:g9Et(es(E),[E*10,E/5,E*2,E*4].filter(function(x){return x%1===0;}).map(es)),s:[
    `<b>O que a questão pede:</b> descubra quantos centímetros reais cada centímetro desenhado representa.`,
    `<b>O que já sabemos:</b> o muro mede ${m(R_)} na realidade e ${d} cm no papel.`,
    `<b>A ideia:</b> uma escala compara comprimentos na mesma unidade. Passe tudo para centímetros e divida os dois valores pelo tamanho do desenho. Assim o primeiro vira 1.`,
    `<b>Convertendo:</b> ${n(R_)} × 100 = ${n(R_*100)} cm.`,
    `<b>No papel:</b> ${d} ÷ ${d} = 1 cm.`,
    `<b>No muro:</b> ${n(R_*100)} ÷ ${d} = ${E} cm. A escala é ${es(E)}.`,
    `<b>Conferindo:</b> ${d} × ${E} = ${n(R_*100)} cm, como no muro.`,
    `<b>Cuidado:</b> comparar metros com centímetros sem converter muda a escala por um fator de 100.`
  ]};},
/* o que a escala quer dizer */
function(){var E=r.p([20,50,100,200,300,400,500]),a='1 cm no desenho vale '+m(E/100)+' na realidade';return {q:'O que quer dizer a escala '+es(E)+' numa planta?',a:a,o:g9Et(a,['1 cm no desenho vale '+m(E)+' na realidade','1 m no desenho vale '+cm(E)+' na realidade','1 cm no desenho vale '+m(E/10)+' na realidade']),s:[
    `<b>O que a questão pede:</b> explique quanto vale um centímetro da planta na realidade.`,
    `<b>O que já sabemos:</b> na escala ${es(E)}, o primeiro número se refere ao papel e o segundo, ao objeto real.`,
    `<b>A ideia:</b> os dois números usam a mesma unidade. Se você medir em centímetros no desenho, vai obter centímetros na realidade. Para responder em metros, agrupe de 100 em 100.`,
    `<b>Lendo a escala:</b> 1 cm no papel representa ${E} cm reais.`,
    `<b>Passando para metros:</b> ${E} ÷ 100 = ${m(E/100)}.`,
    `<b>Conferindo:</b> ${n(E/100)} × 100 = ${E} cm.`,
    `<b>Cuidado:</b> dizer que 1 cm vale ${E} metros troca a unidade e faz a medida ficar cem vezes maior.`
  ]};},
/* planta: dimensões reais */
function(){var E=r.p([50,100,200]),a=r.i(3,9),b=r.i(2,8);if(a===b)a++;var f=function(k){return n(a*k)+' m por '+n(b*k)+' m';},k=E/100;return {q:'Na planta de uma casa, na escala '+es(E)+', a sala é um retângulo de '+a+' cm por '+b+' cm. Quais são as medidas reais da sala?',a:f(k),o:g9Et(f(k),[f(k*10),f(k/10),f(k*2),f(k*4)]),s:[
    `<b>O que a questão pede:</b> ache as duas medidas reais da sala.`,
    `<b>O que já sabemos:</b> o desenho mede ${a} cm por ${b} cm. Cada centímetro representa ${E} cm reais.`,
    `<b>A ideia:</b> divida por 100 para saber o valor de cada centímetro em metros. Depois conte quantas vezes esse valor aparece em cada lado.`,
    `<b>Escala em metros:</b> ${E} ÷ 100 = ${m(k)}.`,
    `<b>Primeiro lado:</b> ${a} × ${n(k)} = ${m(a*k)}.`,
    `<b>Segundo lado:</b> ${b} × ${n(k)} = ${m(b*k)}. A sala mede ${f(k)}.`,
    `<b>Conferindo:</b> volte ao desenho. ${n(a*k)} ÷ ${n(k)} = ${a} e ${n(b*k)} ÷ ${n(k)} = ${b}.`,
    `<b>Cuidado:</b> multiplicar um lado pelo outro daria a área. A pergunta pede duas medidas.`
  ]};},
/* planta: área real */
function(){var E=r.p([50,100,200]),a=2*r.i(2,5),b=2*r.i(1,4),k=E/100,f=function(x){return n(x)+' m²';},S=a*b*k*k;return {q:'Uma planta tem escala '+es(E)+'. Nela, um quarto aparece com '+a+' cm por '+b+' cm. Qual é a área real do quarto?',a:f(S),o:g9Er(S,[a*b*E,k===1?2*(a+b):a*b,a*b*k===S?S/2:a*b*k],f,2),s:[
    `<b>O que a questão pede:</b> calcule a área real do quarto em metros quadrados.`,
    `<b>O que já sabemos:</b> na planta, os lados medem ${a} cm e ${b} cm. Cada centímetro representa ${E} cm.`,
    `<b>A ideia:</b> converta os dois lados em metros. O produto deles conta quantos quadrados de um metro de lado cobrem o chão.`,
    `<b>Escala:</b> ${E} ÷ 100 = ${m(k)} por centímetro.`,
    `<b>Comprimento:</b> ${a} × ${n(k)} = ${m(a*k)}.`,
    `<b>Largura:</b> ${b} × ${n(k)} = ${m(b*k)}.`,
    `<b>Área:</b> ${n(a*k)} × ${n(b*k)} = ${f(S)}.`,
    `<b>Conferindo:</b> divida pela largura. ${n(S)} ÷ ${n(b*k)} = ${m(a*k)}.`,
    `<b>Cuidado:</b> a escala vale nas duas direções. Aplique a conversão também à largura.`
  ]};},
/* maquete */
function(){var E=r.p([50,100,150,200]),d=r.i(6,40),R_=d*E/100,o=r.p(['um prédio','uma torre','uma igreja','um estádio']);return {q:'A maquete de '+o+' de '+m(R_)+' de altura foi feita na escala '+es(E)+'. Qual é a altura da maquete?',a:cm(d),o:g9Er(d,[R_,d*10,d/10],cm,2),s:[
    `<b>O que a questão pede:</b> descubra a altura da maquete em centímetros.`,
    `<b>O que já sabemos:</b> a altura real é ${m(R_)}. A maquete é uma cópia reduzida. Cada centímetro dela representa ${E} cm da construção.`,
    `<b>A ideia:</b> pense em dividir a altura real em pedaços de ${E} cm. Cada pedaço vai ocupar um centímetro na maquete.`,
    `<b>Igualando as unidades:</b> um metro tem 100 cm. ${n(R_)} × 100 = ${n(R_*100)} cm.`,
    `<b>Contando os pedaços:</b> ${n(R_*100)} ÷ ${E} = ${d}. A altura será ${d} cm.`,
    `<b>Conferindo:</b> ${d} × ${E} = ${n(R_*100)} cm reais.`,
    `<b>Cuidado:</b> se você dividir a medida em metros, o resultado ainda estará em metros.`
  ]};},
/* escala no plano cartesiano */
function(){var t=g9Terno(r,8),x=r.i(-5,2),y=r.i(-5,2),A=[x,y],B=[x+t[0]*r.s(),y+t[1]*r.s()],e=r.p([2,3,5,10,20]);return {q:'Num mapa feito no plano cartesiano, cada unidade representa '+e+' km. Qual é a distância real, em linha reta, entre as cidades A'+g9P(A)+' e B'+g9P(B)+'?',a:km(t[2]*e),o:g9Er(t[2]*e,[(t[0]+t[1])*e,t[2],(t[2]+1)*e],km,e),s:[
    `<b>O que a questão pede:</b> meça a distância real em linha reta.`,
    `<b>O que já sabemos:</b> cada espaço na grade representa ${e} km. Compare as colunas e depois as alturas dos dois pontos.`,
    `<b>A ideia:</b> os dois deslocamentos formam um canto reto. Pelo teorema de Pitágoras, a soma dos quadrados deles dá o quadrado da distância direta.`,
    `<b>Colunas:</b> ${g9dif(Math.max(A[0],B[0]),Math.min(A[0],B[0]))} = ${t[0]}.`,
    `<b>Alturas:</b> ${g9dif(Math.max(A[1],B[1]),Math.min(A[1],B[1]))} = ${t[1]}.`,
    `<b>Distância na grade:</b> ${t[0]}² + ${t[1]}² = ${t[0]**2} + ${t[1]**2} = ${t[2]**2}. A raiz é ${t[2]}.`,
    `<b>Convertendo:</b> ${t[2]} × ${e} = ${km(t[2]*e)}.`,
    `<b>Conferindo:</b> ${t[2]*e} ÷ ${e} = ${t[2]} unidades.`,
    `<b>Cuidado:</b> somar os deslocamentos mede o caminho que faz uma curva.`
  ]};},
/* mais detalhes */
function(){var L=r.sh([50,100,200,500,1000,5000,10000]).slice(0,4),a=Math.min.apply(0,L);return {q:'O mesmo terreno foi desenhado em quatro escalas: '+L.slice(0,3).map(es).join('; ')+' e '+es(L[3])+'. Em qual delas o desenho fica maior?',a:es(a),o:L.filter(function(x){return x!==a;}).map(es),s:[
    `<b>O que a questão pede:</b> escolha o desenho em que o terreno aparece maior.`,
    `<b>O que já sabemos:</b> o terreno é o mesmo nas quatro opções. Em cada escala, o segundo número diz quantos centímetros reais cabem em 1 cm do papel.`,
    `<b>A ideia:</b> para desenhar um lado, você divide o comprimento real pelo segundo número. Quanto menor for esse divisor, maior será o comprimento no papel.`,
    `<b>Comparando:</b> em ordem crescente, as escalas pelo segundo número são ${L.slice().sort(function(x,y){return x-y;}).map(es).join(', ')}. Escolha ${es(a)}.`,
    `<b>Conferindo:</b> um trecho de ${a} cm reais ocupa ${a} ÷ ${a} = 1 cm nessa escala. Nas outras, ocupa menos de 1 cm.`,
    `<b>Cuidado:</b> um número maior depois dos dois pontos indica uma redução maior. Você vê menos detalhes.`
  ]};},
/* ampliação */
function(){var k=r.p([2,4,5,10,20]),d=r.p([2,4,6,8,10,12]),b=r.p(['uma formiga','um besouro','um chip de celular','uma semente','um parafuso de relógio']),f=function(x){return n(x)+' mm';},R_=d*10/k;return {q:'O desenho de '+b+' foi feito na escala '+k+' : 1 e tem '+d+' cm de comprimento. Qual é o comprimento real?',a:f(R_),o:g9Er(R_,[d*k*10,R_*10,R_/10],f,1),s:[
    `<b>O que a questão pede:</b> encontre o tamanho real em milímetros.`,
    `<b>O que já sabemos:</b> o desenho mede ${d} cm. Na escala ${k} : 1, ${k} unidades no papel representam uma unidade real.`,
    `<b>A ideia:</b> o desenho foi ampliado. Para desfazer a ampliação, divida pelo número de vezes que a medida foi aumentada.`,
    `<b>Mudando a unidade:</b> cada centímetro contém 10 milímetros. ${d} × 10 = ${d*10} mm.`,
    `<b>Voltando ao tamanho real:</b> ${d*10} ÷ ${k} = ${f(R_)}.`,
    `<b>Conferindo:</b> amplie outra vez. ${n(R_)} × ${k} = ${d*10} mm, a medida do desenho.`,
    `<b>Cuidado:</b> repare na posição do 1. Se estivesse à esquerda, a escala indicaria uma redução.`
  ]};},
/* 1 cm² do desenho */
function(){var E=r.p([100,200,300,400,500,1000]),k=E/100,f=function(x){return n(x)+' m²';};return {q:'Numa planta com escala '+es(E)+', quantos metros quadrados reais cabem em 1 cm² do desenho?',a:f(k*k),o:g9Er(k*k,[k===1?100:k,k*10,k*k*10],f,1),s:[
    `<b>O que a questão pede:</b> descubra a área real representada por 1 cm² na planta.`,
    `<b>O que já sabemos:</b> imagine um quadradinho de 1 cm por 1 cm. Na escala ${es(E)}, cada lado representa ${E} cm reais.`,
    `<b>A ideia:</b> como a resposta é em metros quadrados, converta o comprimento de cada lado para metros e multiplique largura por altura.`,
    `<b>Convertendo:</b> um metro tem 100 cm. ${E} ÷ 100 = ${m(k)}.`,
    `<b>Medindo a superfície:</b> ${k} × ${k} = ${f(k*k)}.`,
    `<b>Conferindo:</b> divida a área por um lado. ${k*k} ÷ ${k} = ${m(k)}. Os lados são iguais, como esperado.`,
    `<b>Cuidado:</b> ao converter só um lado, você obtém um comprimento em metros. Ainda precisa calcular a área.`
  ]};}
]);}});
