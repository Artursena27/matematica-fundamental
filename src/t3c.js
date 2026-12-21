/* ===== ÂNGULOS INTERNOS E EXTERNOS DOS POLÍGONOS CONVEXOS (8º ano) ===== */
function nmPol(k){return POL[k]?POL[k]+' ('+k+' lados)':'polígono de '+k+' lados';}
/* 3 alternativas erradas, positivas e sem repetir */
function errPol(certa,cand,fmt,passo){
  var v=[],usa=function(x){x=rnd(x,2);if(x>0&&x!==certa&&v.indexOf(x)<0&&v.length<3)v.push(x);};
  cand.forEach(usa);for(var k=1;v.length<3;k++){usa(certa+k*passo);usa(certa-k*passo);}
  return v.map(fmt);
}
/* desenha um polígono convexo com os ângulos internos REAIS; rot = textos dos ângulos; ext = mostra os externos */
function figPol(ang,rot,ext){
  var N=ang.length,rad=Math.PI/180,dir=[],a=90,P=[],k;
  for(k=0;k<N;k++){dir.push(a);a+=180-ang[(k+1)%N];}
  /* lado k tangencia um círculo; o vértice k fica entre os lados k−1 e k */
  for(k=0;k<N;k++){var e=(180-ang[k])/2,m=(dir[k]-e)*rad,d=1/Math.cos(e*rad);P.push([d*Math.cos(m),d*Math.sin(m)]);}
  var pr=ext?0.62:0,X=P.map(function(q){return q[0];}),Y=P.map(function(q){return q[1];});
  var x0=Math.min.apply(0,X)-pr,x1=Math.max.apply(0,X)+pr,y0=Math.min.apply(0,Y)-pr,y1=Math.max.apply(0,Y)+pr;
  var W=270,H=190,mg=16,s=Math.min((W-2*mg)/(x1-x0),(H-2*mg)/(y1-y0));
  var ox=(W-s*(x1-x0))/2,oy=(H-s*(y1-y0))/2;
  var Z=P.map(function(q){return [ox+(q[0]-x0)*s,oy+(q[1]-y0)*s];});
  var f=function(x){return x.toFixed(1);},u=function(A,B){var dx=B[0]-A[0],dy=B[1]-A[1],l=Math.sqrt(dx*dx+dy*dy);return [dx/l,dy/l];};
  var h='<polygon points="'+Z.map(function(z){return f(z[0])+','+f(z[1]);}).join(' ')+'" fill="#1CB0F6" fill-opacity=".12" stroke="#1CB0F6" stroke-width="2.5" stroke-linejoin="round"/>';
  /* rótulo inteiro dentro da figura (interno) e sem encostar em outro */
  var cx=[],dentro=function(x,y){for(var j=0;j<N;j++){var A=Z[j],B=Z[(j+1)%N],dx=B[0]-A[0],dy=B[1]-A[1];if((dx*(y-A[1])-dy*(x-A[0]))/Math.sqrt(dx*dx+dy*dy)<3)return false;}return true;};
  for(k=0;k<N;k++){
    var V=Z[k],A=Z[(k+N-1)%N],B=Z[(k+1)%N],ua=u(V,A),ub=u(V,B),r=ext?17:15;
    if(ext){ua=[-ua[0],-ua[1]];h+='<line x1="'+f(V[0])+'" y1="'+f(V[1])+'" x2="'+f(V[0]+ua[0]*40)+'" y2="'+f(V[1]+ua[1]*40)+'" stroke="currentColor" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="4 3"/>';}
    h+='<path d="M'+f(V[0]+ua[0]*r)+' '+f(V[1]+ua[1]*r)+' A'+r+' '+r+' 0 0 '+((ua[0]*ub[1]-ua[1]*ub[0])>0?1:0)+' '+f(V[0]+ub[0]*r)+' '+f(V[1]+ub[1]*r)+'" fill="none" stroke="#FF9600" stroke-width="2"/>';
    var bx=ua[0]+ub[0],by=ua[1]+ub[1],l=Math.sqrt(bx*bx+by*by)||1,t=ext?31:28,w=String(rot[k]).length*3.6+1,X0,Y0,ok=false;
    for(;t<=(ext?31:70)&&!ok;t+=ok?0:2){X0=V[0]+bx/l*t;Y0=V[1]+by/l*t;ok=ext||(dentro(X0-w,Y0-6)&&dentro(X0+w,Y0-6)&&dentro(X0-w,Y0+6)&&dentro(X0+w,Y0+6));}
    if(!ok||cx.some(function(c){return Math.abs(c[0]-X0)<c[2]+w+4&&Math.abs(c[1]-Y0)<15;}))return '';
    cx.push([X0,Y0,w]);
    h+='<text x="'+f(X0)+'" y="'+f(Y0+4)+'" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">'+rot[k]+'</text>';
  }
  return '<br><svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" style="max-width:100%;height:auto;display:block;margin:10px auto 0" role="img" aria-label="Polígono convexo de '+N+' lados com os ângulos '+(ext?'externos':'internos')+' marcados">'+h+'</svg>';
}
/* sorteia N ângulos múltiplos de 5 com a soma pedida, cada um entre lo e hi */
function angPol(r,N,soma,lo,hi){
  for(;;){var v=[],t=0;for(var k=0;k<N-1;k++){var x=5*r.i(lo/5,hi/5);v.push(x);t+=x;}var z=soma-t;if(z>=lo&&z<=hi){v.push(z);return v;}}
}
/* ângulos escritos como c·x + b, com a soma pedida */
function algPol(r,N,soma,lo,hi){
  for(;;){
    var x=5*r.i(2,14),c=[],b=[],v=[],t=0,k;
    for(k=0;k<N;k++){c.push(r.i(1,3));if(k<N-1){b.push(10*r.i(-2,4));t+=c[k]*x+b[k];}}
    b.push(soma-t-c[N-1]*x);
    for(k=0;k<N;k++)v.push(c[k]*x+b[k]);
    if(Math.abs(b[N-1])<=60&&v.every(function(y){return y>=lo&&y<=hi;}))
      return {x:x,v:v,c:c.reduce(function(p,q){return p+q;}),b:b.reduce(function(p,q){return p+q;}),t:c.map(function(q,j){return poly([[q,'x'],[b[j],'']])+'°';}).map(function(s){return /[+−]/.test(s.slice(1))?s:s.replace('°','');})};
  }
}
/* sorteia até a figura sair legível */
function comFig(sorteia,desenha){for(var k=0;k<400;k++){var v=sorteia(),g=desenha(v);if(g)return {v:v,g:g};}return {v:v,g:''};}
function eLista(a){return a.slice(0,-1).join(', ')+' e '+a[a.length-1];}

topic({id:'poligonos-angulos',nome:'Ângulos internos e externos dos polígonos convexos',ano:'8º ano',area:'Geometria',
tags:'polígono convexo ângulo interno ângulo externo soma dos ângulos internos soma dos ângulos externos regular 360 180',
teoria:'<h3>O que é um polígono convexo</h3><p>É o polígono “sem reentrância”: nenhum canto entra para dentro da figura. Todo ângulo interno dele é <b>menor que 180°</b>.</p>'+
'<h3>Ângulo interno e ângulo externo</h3><p>O <b>interno</b> fica dentro, entre dois lados vizinhos. O <b>externo</b> aparece quando você estica um lado: fica entre esse prolongamento e o lado seguinte. Juntos, eles formam uma linha reta:</p><div class="ex"><b>interno + externo = 180°</b><br>Interno de 130° → externo = 180 − 130 = <b>50°</b>.</div>'+
'<h3>Caso 1 — Soma dos ângulos internos</h3><p>De um vértice, as diagonais dividem o polígono em (n − 2) triângulos de 180° cada.</p><div class="ex"><b>S = (n − 2) × 180°</b><br>Pentágono: (5 − 2) × 180 = 3 × 180 = <b>540°</b>.</div>'+
'<h3>Caso 2 — Soma dos ângulos externos</h3><p>Imagine dar uma volta completa andando pelo contorno: em cada canto você gira o ângulo externo. No fim, girou uma volta inteira.</p><div class="ex">Soma dos externos = <b>360°</b>, para <b>qualquer</b> número de lados.</div>'+figPol([115,100,110,120,95],['65°','80°','70°','60°','85°'],true)+'<p class="small" style="text-align:center">65 + 80 + 70 + 60 + 85 = 360°</p>'+
'<h3>Caso 3 — Polígono regular</h3><p>Regular = todos os lados e todos os ângulos iguais. É só dividir por n.</p><div class="ex">Externo = {360°/n} &nbsp; e &nbsp; interno = 180° − externo.<br>Hexágono regular: externo = 360 ÷ 6 = <b>60°</b>; interno = 180 − 60 = <b>120°</b>.</div>'+
'<h3>Caso 4 — Descobrir um ângulo que falta</h3><div class="ex">Quadrilátero com 80°, 95°, 110° e x. A soma é 360°:<br>80 + 95 + 110 = 285 → x = 360 − 285 = <b>75°</b>.</div>'+
'<h3>Caso 5 — Descobrir o número de lados</h3><div class="ex"><b>Pela soma:</b> S = 1.440° → n − 2 = 1440 ÷ 180 = 8 → <b>n = 10</b>.<br><b>Pelo externo:</b> 45° → n = 360 ÷ 45 = <b>8</b>.<br><b>Pelo interno:</b> 150° → externo = 30° → n = 360 ÷ 30 = <b>12</b>.</div>'+
'<h3>Caso 6 — Ângulos com x</h3><div class="ex">Quadrilátero com ângulos x, 2x, x + 20° e 2x − 20°.<br>Some tudo: 6x = 360 → x = <b>60°</b>.<br>Confira: 60 + 120 + 80 + 100 = 360 ✓</div>'+
'<h3>Erros comuns</h3><ul><li>Usar n × 180 e esquecer de tirar 2 do n.</li><li>Achar que a soma dos externos cresce com o número de lados. Ela é sempre 360°.</li><li>Dividir a soma por n quando o polígono <b>não</b> é regular.</li></ul>',
gen:function(r,i){
  var ns=[5,6,7,8,9,10,11,12,15,20],reg=[5,6,8,9,10,12,15,18,20,24,30,36];
  var lad=function(x){return n(x)+' lados';};
  return mix(i,[
/* básico */
function(){var k=r.p(ns),S=(k-2)*180;return {q:'Qual é a soma dos ângulos internos de um '+nmPol(k)+' convexo?',a:grau(S),o:errPol(S,[k*180,(k-1)*180,360],grau,180),s:['S = (n − 2) × 180°.','S = ('+k+' − 2) × 180° = '+(k-2)+' × 180° = '+grau(S)+'.']};},
function(){var x=5*r.i(8,34);if(x===90)x=95;return {q:'Em um vértice de um polígono convexo, o ângulo interno mede '+x+'°. Quanto mede o ângulo externo desse vértice?',a:grau(180-x),o:errPol(180-x,[x,360-x,Math.abs(90-x)],grau,10),s:['O interno e o externo do mesmo vértice formam uma linha reta: somam 180°.','180° − '+x+'° = '+(180-x)+'°.']};},
function(){var k=r.p(ns);return {q:'Qual é a soma dos ângulos externos de um '+nmPol(k)+' convexo, um em cada vértice?',a:'360°',o:errPol(360,[(k-2)*180,k*180,180],grau,180),s:['A soma dos ângulos externos de qualquer polígono convexo é 360°: é uma volta completa.','Não depende do número de lados. A conta (n − 2) × 180° é para os ângulos <b>internos</b>.']};},
function(){var k=r.p(reg);return {q:'Quanto mede cada ângulo externo de um '+nmPol(k)+' regular?',a:grau(360/k),o:errPol(360/k,[180-360/k,180/k,720/k],grau,5),s:['Os ângulos externos somam 360° e, no polígono regular, são todos iguais.','360° ÷ '+k+' = '+grau(360/k)+'.']};},
function(){var k=r.p(reg),e=360/k;return {q:'Quanto mede cada ângulo interno de um '+nmPol(k)+' regular?',a:grau(180-e),o:errPol(180-e,[e,180-e/2,180-2*e],grau,6),s:['Soma dos internos: ('+k+' − 2) × 180° = '+grau((k-2)*180)+'.','São '+k+' ângulos iguais: '+n((k-2)*180)+' ÷ '+k+' = '+grau(180-e)+'.','Conferindo pelo externo: 360 ÷ '+k+' = '+grau(e)+' e 180 − '+n(e)+' = '+grau(180-e)+'.']};},
/* com figura */
function(){var z=comFig(function(){return angPol(r,4,360,55,140);},function(v){return figPol(v,[v[0]+'°',v[1]+'°',v[2]+'°','x']);}),v=z.v,x=v[3],t=360-x;return {q:'Um quadrilátero convexo tem ângulos internos de '+eLista([v[0]+'°',v[1]+'°',v[2]+'°'])+'. Quanto mede o quarto ângulo, x?'+z.g,a:grau(x),o:errPol(x,[180-x,x+20,x-10],grau,10),s:['Soma dos internos do quadrilátero: (4 − 2) × 180° = 360°.',v[0]+' + '+v[1]+' + '+v[2]+' = '+t+'.','x = 360° − '+t+'° = '+x+'°.']};},
function(){var N=r.p([5,6]),S=(N-2)*180,z=comFig(function(){return angPol(r,N,S,75,150);},function(v){return figPol(v,v.slice(0,-1).map(grau).concat('x'));}),v=z.v,x=v[N-1],d=v.slice(0,-1);return {q:'Um '+POL[N]+' convexo tem ângulos internos de '+eLista(d.map(grau))+'. Quanto mede o ângulo x que falta?'+z.g,a:grau(x),o:errPol(x,[180-x,x-20,x+10],grau,10),s:['Soma dos internos: ('+N+' − 2) × 180° = '+S+'°.',d.join(' + ')+' = '+(S-x)+'.','x = '+S+'° − '+(S-x)+'° = '+x+'°.']};},
function(){var N=r.p([4,5]),z=comFig(function(){return angPol(r,N,360,45,115);},function(v){return figPol(v.map(function(y){return 180-y;}),v.slice(0,-1).map(grau).concat('x'),true);}),v=z.v,x=v[N-1],d=v.slice(0,-1);return {q:'Os ângulos externos de um '+POL[N]+' convexo medem '+eLista(d.map(grau).concat('x'))+'. Qual é o valor de x?'+z.g,a:grau(x),o:errPol(x,[180-x,x+15,x-15],grau,10),s:['A soma dos ângulos externos é sempre 360°.',d.join(' + ')+' = '+(360-x)+'.','x = 360° − '+(360-x)+'° = '+x+'°.']};},
/* caminho de volta */
function(){var k=r.p(ns.concat([13,14,16,18])),S=(k-2)*180;return {q:'A soma dos ângulos internos de um polígono convexo é '+grau(S)+'. Quantos lados ele tem?',a:lad(k),o:errPol(k,[k-2,k+2,k-1],lad,1),s:['(n − 2) × 180 = '+n(S)+'.','n − 2 = '+n(S)+' ÷ 180 = '+(k-2)+'.','n = '+(k-2)+' + 2 = '+k+'.']};},
function(){var k=r.p(reg),e=360/k;return {q:'Cada ângulo externo de um polígono regular mede '+grau(e)+'. Quantos lados ele tem?',a:lad(k),o:errPol(k,[k/2===Math.floor(k/2)?k/2:k-2,k+2,k-1],lad,1),s:['Os externos somam 360° e são todos iguais.','n = 360 ÷ '+n(e)+' = '+k+'.']};},
function(){var k=r.p(reg),e=360/k;return {q:'Cada ângulo interno de um polígono regular mede '+grau(180-e)+'. Quantos lados ele tem?',a:lad(k),o:errPol(k,[k-2,k+2,k+1],lad,1),s:['Passe para o ângulo externo, que é mais fácil: 180° − '+grau(180-e)+' = '+grau(e)+'.','n = 360 ÷ '+n(e)+' = '+k+'.']};},
/* com x */
function(){var z=comFig(function(){return algPol(r,4,360,50,135);},function(g){return figPol(g.v,g.t);}),g=z.v;return {q:'Os ângulos internos de um quadrilátero convexo medem '+eLista(g.t)+'. Qual é o valor de x?'+z.g,a:grau(g.x),o:errPol(g.x,[g.x+10,g.x-5,g.x*2],grau,5),s:['A soma dos internos do quadrilátero é 360°.','Juntando tudo: '+poly([[g.c,'x'],[g.b,'']])+' = 360.',(g.b?g.c+'x = '+(360-g.b)+'. ':'')+'x = '+(360-g.b)+' ÷ '+g.c+' = '+g.x+'°.','Conferindo os ângulos: '+g.v.join(' + ')+' = 360 ✓']};},
function(){var g=algPol(r,5,540,60,155),M=Math.max.apply(0,g.v);return {q:'Os ângulos internos de um pentágono convexo medem '+eLista(g.t)+'. Quanto mede o <b>maior</b> deles?',a:grau(M),o:errPol(M,[g.x,Math.min.apply(0,g.v),M-10],grau,10),s:['Soma dos internos do pentágono: (5 − 2) × 180° = 540°.','Juntando tudo: '+poly([[g.c,'x'],[g.b,'']])+' = 540 → x = '+(540-g.b)+' ÷ '+g.c+' = '+g.x+'°.','Trocando x por '+g.x+': '+eLista(g.v.map(grau))+'.','O maior mede '+M+'°. Cuidado: a pergunta não é o valor de x.']};},
function(){var g=algPol(r,4,360,35,130);return {q:'Os ângulos externos de um quadrilátero convexo medem '+eLista(g.t)+'. Qual é o valor de x?',a:grau(g.x),o:errPol(g.x,[g.x+5,g.x-5,180-g.x],grau,5),s:['A soma dos externos é sempre 360°.','Juntando tudo: '+poly([[g.c,'x'],[g.b,'']])+' = 360.',(g.b?g.c+'x = '+(360-g.b)+'. ':'')+'x = '+(360-g.b)+' ÷ '+g.c+' = '+g.x+'°.']};},
/* relação entre interno e externo */
function(){var m=r.p([2,3,4,5,8,9]),e=180/(m+1),k=2*(m+1);return {q:'Em um polígono regular, cada ângulo interno mede '+({2:'o dobro',3:'o triplo',4:'o quádruplo'}[m]||m+' vezes a medida')+' do ângulo externo. Quantos lados tem esse polígono?',a:lad(k),o:errPol(k,[m+1,k-2,k+2],lad,1),s:['Chame o externo de x. O interno é '+m+'x.','Interno + externo = 180°: '+m+'x + x = '+(m+1)+'x = 180 → x = '+grau(e)+'.','n = 360 ÷ '+n(e)+' = '+k+'.']};},
function(){var k=r.p([5,6,8,9,10,12,15,18,20]),e=360/k,d=180-2*e;return {q:'Em um polígono regular, a diferença entre o ângulo interno e o ângulo externo é de '+grau(d)+'. Quantos lados ele tem?',a:lad(k),o:errPol(k,[k+2,k-1,k+1],lad,1),s:['Interno + externo = 180° e interno − externo = '+grau(d)+'.','Subtraindo uma da outra: 2 × externo = 180 − '+n(d)+' = '+n(2*e)+' → externo = '+grau(e)+'.','n = 360 ÷ '+n(e)+' = '+k+'.']};},
function(){var m=r.i(2,9),k=2*m+2,S=360*m;return {q:'A soma dos ângulos internos de um polígono convexo é igual '+({2:'ao dobro',3:'ao triplo',4:'ao quádruplo'}[m]||'a '+m+' vezes o valor')+' da soma dos seus ângulos externos. Quantos lados ele tem?',a:lad(k),o:errPol(k,[m+2,2*m,k+1],lad,1),s:['A soma dos externos é 360°. Então a soma dos internos é '+m+' × 360° = '+grau(S)+'.','n − 2 = '+n(S)+' ÷ 180 = '+(2*m)+'.','n = '+(2*m)+' + 2 = '+k+'.']};},
/* situações e desafio */
function(){var k=r.p([5,6,8,9,10,12,15,18,20]),e=360/k,L=r.i(2,9);return {q:'Um robô anda '+L+' m em linha reta e gira '+grau(e)+' para a esquerda. Ele repete isso até voltar ao ponto de partida pela primeira vez. Quantos metros ele andou ao todo?',a:n(k*L)+' m',o:errPol(k*L,[(k-1)*L,(k+1)*L,(k-2)*L],function(x){return n(x)+' m';},L),s:['O caminho é um polígono regular, e o giro em cada canto é o ângulo externo: '+grau(e)+'.','Número de lados: 360 ÷ '+n(e)+' = '+k+'.','Distância: '+k+' × '+L+' = '+n(k*L)+' m.']};},
function(){var z=r.p([[4,6],[4,5],[5,6],[6,8],[4,8],[5,8],[4,9],[4,10],[6,9],[5,10],[4,12],[6,10],[5,12],[5,9]]),A=180-360/z[0],B=180-360/z[1],x=360-A-B,nr=function(k){return k===4?'um quadrado':'um '+POL[k]+' regular';};return {q:'Em um piso, '+nr(z[0])+' e '+nr(z[1])+' estão encostados lado a lado e têm um vértice em comum. Quanto mede o ângulo que sobra em volta desse vértice?',a:grau(x),o:errPol(x,[A+B,180-x,x-15],grau,15),s:['Ângulo interno de '+nr(z[0])+': '+grau(A)+'. De '+nr(z[1])+': '+grau(B)+'.','Em volta de um ponto cabem 360°.','360 − '+n(A)+' − '+n(B)+' = '+grau(x)+'.']};},
function(){var k=r.p([5,6,8,9,10,12]),V=[['A soma dos ângulos externos é 360°.','A soma dos ângulos externos é '+grau((k-2)*180)+'.'],['A soma dos ângulos internos é '+grau((k-2)*180)+'.','A soma dos ângulos internos é '+grau(k*180)+'.'],['Em cada vértice, interno + externo = 180°.','Em cada vértice, interno + externo = 360°.'],['Todo ângulo interno é menor que 180°.','Pode ter um ângulo interno maior que 180°.']],c=r.i(0,3);return {q:'Sobre um '+nmPol(k)+' <b>convexo</b>, qual afirmação é verdadeira?',a:V[c][0],o:V.filter(function(_,j){return j!==c;}).map(function(y){return y[1];}),s:['Soma dos internos: ('+k+' − 2) × 180° = '+grau((k-2)*180)+'. Soma dos externos: sempre 360°.','No mesmo vértice, interno + externo = 180°. No convexo, nenhum interno passa de 180°.','A única verdadeira é: “'+V[c][0]+'”']};}
]);}});
/* deixa o assunto logo depois de "Polígonos: ângulos internos e diagonais" */
(function(){var t=TOPICS.pop();t.teoria=t.teoria.replace(/\{([^{}\/]+)\/([^{}]+)\}/g,function(_,a,b){return F(a,b);});var k=TOPICS.map(function(x){return x.id;}).indexOf('poligonos');TOPICS.splice(k+1,0,t);})();
