/* ===== FIGURAS DO 9º ANO: plano cartesiano e sólidos geométricos (caps. 27 e 28) ===== */
var G9_AZ='#1CB0F6',G9_LA='#E8590C',G9_VD='#1E8E3E',G9_CZ='#55627F';
function g9f(x){return String(Math.round(x*10)/10);}
function g9Svg(w,h,rot,corpo){
  w=Math.round(w);h=Math.round(h);
  return '<svg viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" style="max-width:100%;height:auto;display:block;margin:10px auto 0" role="img" aria-label="'+rot+'"><g font-size="13" font-weight="700" fill="currentColor">'+corpo+'</g></svg>';
}
/* texto com contorno branco, para não sumir em cima das linhas */
function g9T(x,y,t,o){o=o||{};
  return '<text x="'+g9f(x)+'" y="'+g9f(y)+'" text-anchor="'+(o.a||'middle')+'"'+(o.c?' fill="'+o.c+'"':'')+(o.s?' font-size="'+o.s+'"':'')+(o.w?' font-weight="'+o.w+'"':'')+' stroke="#fff" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke">'+t+'</text>';
}
function g9L(a,b,o){o=o||{};
  return '<line x1="'+g9f(a[0])+'" y1="'+g9f(a[1])+'" x2="'+g9f(b[0])+'" y2="'+g9f(b[1])+'" stroke="'+(o.c||'currentColor')+'" stroke-width="'+(o.w||2)+'" stroke-linecap="round"'+(o.d?' stroke-dasharray="5 4"':'')+(o.op?' stroke-opacity="'+o.op+'"':'')+'/>';
}
function g9Pol(P,o){o=o||{};
  return '<polygon points="'+P.map(function(p){return g9f(p[0])+','+g9f(p[1]);}).join(' ')+'" fill="'+(o.f||G9_AZ)+'" fill-opacity="'+(o.fo===undefined?0.14:o.fo)+'" stroke="'+(o.c||'none')+'" stroke-width="'+(o.w||2.5)+'" stroke-linejoin="round"/>';
}
/* par ordenado: com número decimal, separa com ponto e vírgula (padrão brasileiro) */
function g9P(q){var d=q[0]%1!==0||q[1]%1!==0;return '('+n(q[0])+(d?'; ':', ')+n(q[1])+')';}

/* ---------- plano cartesiano ----------
   o.G: polígono [[x,y]…]   o.S: segmentos [{a,b,c,d}]   o.P: pontos [{p:[x,y],t:'A',c}]   o.q: escreve o nome dos quadrantes   o.m: tamanho máximo */
function g9Plano(o){
  var X=[0],Y=[0],add=function(p){X.push(p[0]);Y.push(p[1]);};
  (o.G||[]).forEach(add);(o.G2||[]).forEach(add);(o.S||[]).forEach(function(s){add(s.a);add(s.b);});(o.P||[]).forEach(function(q){add(q.p);});
  if(o.lim){X=X.concat([o.lim[0],o.lim[1]]);Y=Y.concat([o.lim[2],o.lim[3]]);}
  var x0=Math.floor(Math.min.apply(0,X))-1,x1=Math.ceil(Math.max.apply(0,X))+1,y0=Math.floor(Math.min.apply(0,Y))-1,y1=Math.ceil(Math.max.apply(0,Y))+1;
  var M=o.m||290,u=Math.min(27,M/(x1-x0),M/(y1-y0)),mg=15,W=(x1-x0)*u+2*mg,H=(y1-y0)*u+2*mg;
  var px=function(x){return mg+(x-x0)*u;},py=function(y){return mg+(y1-y)*u;},Z=function(p){return [px(p[0]),py(p[1])];};
  var h='',k,passo=u>=15?1:u>=9?2:5;
  for(k=x0;k<=x1;k++)h+='<line x1="'+g9f(px(k))+'" y1="'+g9f(py(y0))+'" x2="'+g9f(px(k))+'" y2="'+g9f(py(y1))+'" stroke="#D5DDF0" stroke-width="1"/>';
  for(k=y0;k<=y1;k++)h+='<line x1="'+g9f(px(x0))+'" y1="'+g9f(py(k))+'" x2="'+g9f(px(x1))+'" y2="'+g9f(py(k))+'" stroke="#D5DDF0" stroke-width="1"/>';
  if(o.G)h+=g9Pol(o.G.map(Z),{c:G9_AZ});
  if(o.G2)h+=g9Pol(o.G2.map(Z),{c:G9_LA,f:G9_LA,fo:.12});
  /* eixos com seta */
  h+=g9L([px(x0),py(0)],[px(x1)+7,py(0)],{w:1.8})+g9L([px(0),py(y0)],[px(0),py(y1)-7],{w:1.8});
  h+='<path d="M'+g9f(px(x1)+3)+' '+g9f(py(0)-4)+' l7 4 l-7 4z M'+g9f(px(0)-4)+' '+g9f(py(y1)-3)+' l4 -7 l4 7z"/>';
  h+=g9T(px(x1)+3,py(0)+16,'x',{s:13})+g9T(px(0)-12,py(y1)+3,'y',{s:13});
  var oc=[[px(x1)+3,py(0)+12],[px(0)-12,py(y1)-1],[px(0)-8,py(0)+9.5]]; /* lugares já ocupados por números e nomes dos eixos */
  for(k=x0+1;k<x1;k++)if(k!==0&&k%passo===0){oc.push([px(k),py(0)+9.5]);h+=g9T(px(k),py(0)+13,n(k),{s:10,c:G9_CZ,w:600});}
  for(k=y0+1;k<y1;k++)if(k!==0&&k%passo===0){oc.push([px(0)-9,py(k)]);h+=g9T(px(0)-5,py(k)+3.5,n(k),{s:10,c:G9_CZ,w:600,a:'end'});}
  h+=g9T(px(0)-5,py(0)+13,'0',{s:10,c:G9_CZ,w:600,a:'end'});
  if(o.q)[[1,1,'1º (+, +)'],[-1,1,'2º (−, +)'],[-1,-1,'3º (−, −)'],[1,-1,'4º (+, −)']].forEach(function(q){h+=g9T(px(q[0]>0?x1/2:x0/2),py(q[1]>0?y1/2:y0/2)+4,q[2],{s:14,c:G9_LA});});
  (o.S||[]).forEach(function(s){h+=g9L(Z(s.a),Z(s.b),{c:s.c||G9_AZ,d:s.d,w:s.w||2.6});if(s.t){var m=[(px(s.a[0])+px(s.b[0]))/2,(py(s.a[1])+py(s.b[1]))/2];h+=g9T(m[0]+(s.dx||0),m[1]+(s.dy||0)+4,s.t,{c:s.c||G9_AZ});}});
  /* nome do ponto: para fora da figura */
  var cx=0,cy=0,np=(o.P||[]).length;(o.P||[]).forEach(function(q){cx+=q.p[0]/np;cy+=q.p[1]/np;});
  (o.P||[]).forEach(function(q){
    var dx=np>1?q.p[0]-cx:1,dy=np>1?q.p[1]-cy:1,l=Math.sqrt(dx*dx+dy*dy);if(l<.01){dx=.7;dy=.7;l=1;}
    var z=Z(q.p),tx=0,ty=0,best=1e9,L=(o.G||[]).map(Z),seg=L.map(function(a,m){return [a,L[(m+1)%L.length]];}).concat((o.S||[]).map(function(t){return [Z(t.a),Z(t.b)];}));
    /* testa várias posições em volta do ponto e fica com a mais livre, de preferência para fora da figura */
    if(q.t)for(var g=0;g<24;g++){
      var an=Math.atan2(-dy,dx)+(g%2?1:-1)*Math.ceil(g/2)*Math.PI/12,X0=z[0]+Math.cos(an)*14.5,Y0=z[1]+Math.sin(an)*14.5,c=Math.ceil(g/2)*.35;
      oc.forEach(function(t){var u1=Math.abs(t[0]-X0),v1=Math.abs(t[1]-Y0);if(u1<12&&v1<11)c+=9;});
      if(Math.abs(X0-px(0))<7)c+=5;if(Math.abs(Y0-py(0))<8)c+=5;
      seg.forEach(function(t){var a=t[0],b=t[1],wx=b[0]-a[0],wy=b[1]-a[1],f=Math.max(0,Math.min(1,((X0-a[0])*wx+(Y0-a[1])*wy)/(wx*wx+wy*wy||1))),e1=a[0]+f*wx-X0,e2=a[1]+f*wy-Y0;if(e1*e1+e2*e2<64)c+=4;});
      if(X0<7||Y0<7||X0>W+2||Y0>H-4)c+=20;
      if(c<best-1e-9){best=c;tx=X0;ty=Y0;}
    }
    if(q.t)oc.push([tx,ty]);
    h+='<circle cx="'+g9f(z[0])+'" cy="'+g9f(z[1])+'" r="4.2" fill="'+(q.c||G9_LA)+'" stroke="#fff" stroke-width="1.2"/>'+(q.t?g9T(tx,ty+4.5,q.t,{s:14}):'');
  });
  return g9Svg(W+8,H+4,o.r||'Plano cartesiano',h);
}
/* vértices com as letras A, B, C… */
function g9Let(V,k){return V.map(function(p,j){return {p:p,t:'ABCDEFGH'[j+(k||0)]};});}
function g9Lista(V){return V.map(function(p,j){return 'ABCDEFGH'[j]+g9P(p);}).map(function(t,j,a){return j===0?t:(j===a.length-1?' e ':', ')+t;}).join('');}

/* ---------- caixa (cubo e paralelepípedo) ---------- */
function g9CaixaC(c,l,h,rc,rl,rh,x,y,E){
  var P=[[x,y],[x+c,y],[x+c,y-h],[x,y-h]],dx=l*.62,dy=-l*.45,B=P.map(function(p){return [p[0]+dx,p[1]+dy];}),k,s='';
  s+=g9Pol([P[0],P[1],B[1],B[2],B[3],P[3]],{fo:.13});
  s+=g9L(B[0],P[0],{d:1,w:1.5,op:.6})+g9L(B[0],B[1],{d:1,w:1.5,op:.6})+g9L(B[0],B[3],{d:1,w:1.5,op:.6});
  [[P[0],P[1]],[P[1],P[2]],[P[2],P[3]],[P[3],P[0]],[P[1],B[1]],[P[2],B[2]],[P[3],B[3]],[B[1],B[2]],[B[2],B[3]]].forEach(function(e){s+=g9L(e[0],e[1],{c:G9_AZ,w:2.4});});
  if(rc)s+=g9T(x+c/2,y+17,rc);
  if(rl)s+=g9T(x+c+dx/2+7,y+dy/2+13,rl,{a:'start'});
  if(rh)s+=g9T(x-7,y-h/2+4,rh,{a:'end'});
  return s;
}
function g9Caixa(c,l,h,rc,rl,rh){
  var m=Math.max(c,l,h),e=110/m,f=function(v){return Math.max(34,v*e);},C=f(c),L=f(l),H=f(h),mgE=rh?String(rh).length*7.4+14:14,mgD=rl?Math.max(10,String(rl).length*7.4+14-L*.31):14;
  return g9Svg(mgE+C+L*.62+mgD,H+L*.45+34,'Paralelepípedo'+(rc?': '+rc+', '+rl+' e '+rh:''),g9CaixaC(C,L,H,rc,rl,rh,mgE,H+L*.45+10));
}
/* ---------- prisma triangular deitado: a base (triângulo) fica de frente ---------- */
function g9PrismaTri(rb,rh,rH,ret){
  var A=[22,142],B=[142,142],C=ret?[22,52]:[88,52],d=[92,-34],q=function(p){return [p[0]+d[0],p[1]+d[1]];},s='';
  s+=g9Pol([A,B,q(B),q(C),C],{fo:.10})+g9Pol([A,B,C],{fo:.2});
  s+=g9L(A,q(A),{d:1,w:1.5,op:.6})+g9L(q(A),q(B),{d:1,w:1.5,op:.6})+g9L(q(A),q(C),{d:1,w:1.5,op:.6});
  [[A,B],[B,C],[C,A],[B,q(B)],[C,q(C)],[q(B),q(C)]].forEach(function(e){s+=g9L(e[0],e[1],{c:G9_AZ,w:2.4});});
  if(!ret)s+=g9L(C,[88,142],{c:G9_LA,d:1,w:2})+'<path d="M88 133 h9 v9" fill="none" stroke="'+G9_LA+'" stroke-width="1.5"/>';
  else s+='<path d="M22 133 h9 v9" fill="none" stroke="'+G9_LA+'" stroke-width="1.5"/>';
  s+=g9T(82,160,rb)+(ret?g9T(27,106,rh,{c:G9_LA,a:'start'}):g9T(84,112,rh,{c:G9_LA,a:'end'}))+g9T(196,140,rH,{a:'start',c:G9_VD});
  return g9Svg(262,170,'Prisma triangular: base '+rb+', altura da base '+rh+', altura do prisma '+rH,s);
}
/* ---------- cilindro e cone ---------- */
function g9Elipse(cx,cy,rx,ry,frente){ /* metade da frente cheia, metade de trás tracejada */
  return '<path d="M'+g9f(cx-rx)+' '+g9f(cy)+' A'+g9f(rx)+' '+g9f(ry)+' 0 0 0 '+g9f(cx+rx)+' '+g9f(cy)+'" fill="none" stroke="'+G9_AZ+'" stroke-width="2.4"/><path d="M'+g9f(cx-rx)+' '+g9f(cy)+' A'+g9f(rx)+' '+g9f(ry)+' 0 0 1 '+g9f(cx+rx)+' '+g9f(cy)+'" fill="none" stroke="'+(frente?G9_AZ:'currentColor')+'" stroke-width="'+(frente?2.4:1.5)+'"'+(frente?'':' stroke-dasharray="5 4" stroke-opacity=".6"')+'/>';
}
function g9CilC(R_,H,rr,rh,cx,cb,diam){
  var ry=R_*.3,ct=cb-H,s='<path d="M'+g9f(cx-R_)+' '+g9f(ct)+' V'+g9f(cb)+' A'+g9f(R_)+' '+g9f(ry)+' 0 0 0 '+g9f(cx+R_)+' '+g9f(cb)+' V'+g9f(ct)+' A'+g9f(R_)+' '+g9f(ry)+' 0 0 0 '+g9f(cx-R_)+' '+g9f(ct)+'z" fill="'+G9_AZ+'" fill-opacity=".14"/>';
  s+=g9Elipse(cx,cb,R_,ry)+g9Elipse(cx,ct,R_,ry,1)+g9L([cx-R_,ct],[cx-R_,cb],{c:G9_AZ,w:2.4})+g9L([cx+R_,ct],[cx+R_,cb],{c:G9_AZ,w:2.4});
  if(rr)s+=(diam?g9L([cx-R_,ct],[cx+R_,ct],{c:G9_LA}):g9L([cx,ct],[cx+R_,ct],{c:G9_LA}))+'<circle cx="'+g9f(cx)+'" cy="'+g9f(ct)+'" r="3" fill="'+G9_LA+'"/>'+g9T(diam?cx:cx+R_/2,ct-ry-7,rr,{c:G9_LA});
  if(rh)s+=g9T(cx+R_+8,(ct+cb)/2+4,rh,{a:'start'});
  return s;
}
function g9Cil(r,h,rr,rh,diam){var e=Math.min(54/r,110/h),R_=Math.max(26,Math.min(60,r*e)),H=Math.max(40,Math.min(120,h*e)),w=2*R_+24+String(rh||'').length*7.6+12;
  return g9Svg(w,H+R_*.6+36,'Cilindro: '+(diam?'diâmetro ':'raio ')+rr+' e altura '+rh,g9CilC(R_,H,rr,rh,14+R_,H+R_*.3+28,diam));}
function g9ConeC(R_,H,rr,rh,rg,cx,cb,corte){
  var ry=R_*.28,V=[cx,cb-H],s='<path d="M'+g9f(cx-R_)+' '+g9f(cb)+' L'+g9f(V[0])+' '+g9f(V[1])+' L'+g9f(cx+R_)+' '+g9f(cb)+' A'+g9f(R_)+' '+g9f(ry)+' 0 0 1 '+g9f(cx-R_)+' '+g9f(cb)+'z" fill="'+G9_AZ+'" fill-opacity=".14"/>';
  s+=g9Elipse(cx,cb,R_,ry)+g9L([cx-R_,cb],V,{c:G9_AZ,w:2.4})+g9L([cx+R_,cb],V,{c:G9_AZ,w:2.4});
  if(corte){var cy=V[1]+H*corte;s+=g9Elipse(cx,cy,R_*corte,ry*corte);}
  if(rh)s+=g9L(V,[cx,cb],{c:G9_LA,d:1})+g9T(cx-5,cb-H*.3,rh,{c:G9_LA,a:'end'});
  if(rr)s+=g9L([cx,cb],[cx+R_,cb],{c:G9_VD})+g9T(cx+R_/2,cb+ry+16,rr,{c:G9_VD});
  if(rh&&rr)s+='<path d="M'+g9f(cx)+' '+g9f(cb-9)+' h9 v9" fill="none" stroke="currentColor" stroke-width="1.3"/>';
  if(rg)s+=g9T(cx+R_/2+9,cb-H/2-3,rg,{a:'start'});
  return s;
}
function g9Cone(r,h,rr,rh,rg){var e=Math.min(64/r,120/h),R_=Math.max(44,Math.min(70,r*e)),H=Math.max(80,Math.min(125,h*e)),ex=rg?Math.max(0,String(rg).length*7.6-R_/2+16):0;
  return g9Svg(2*R_+28+ex,H+R_*.28+34,'Cone: '+(rr?'raio '+rr:'')+(rh?', altura '+rh:'')+(rg?', geratriz '+rg:''),g9ConeC(R_,H,rr,rh,rg,14+R_,H+12));}
/* ---------- pirâmide de base quadrada ou retangular ---------- */
function g9PirC(x,y,c,H,rl,rh,rap,rl2){
  var d=[c*.42,-c*.28],A=[x,y],B=[x+c,y],C=[B[0]+d[0],B[1]+d[1]],D=[A[0]+d[0],A[1]+d[1]],O=[(A[0]+C[0])/2,(A[1]+C[1])/2],V=[O[0],O[1]-H],s='',M=[(B[0]+C[0])/2,(B[1]+C[1])/2];
  s+=g9Pol([A,B,C,V],{fo:.13})+g9L(A,D,{d:1,w:1.5,op:.6})+g9L(D,C,{d:1,w:1.5,op:.6})+g9L(D,V,{d:1,w:1.5,op:.6});
  if(rap)s+=g9Pol([V,O,M],{f:G9_LA,fo:.16});
  [[A,B],[B,C],[A,V],[B,V],[C,V]].forEach(function(e){s+=g9L(e[0],e[1],{c:G9_AZ,w:2.4});});
  if(rh)s+=g9L(V,O,{c:G9_LA,d:1})+'<circle cx="'+g9f(O[0])+'" cy="'+g9f(O[1])+'" r="2.6" fill="'+G9_LA+'"/>'+g9T(O[0]-5,O[1]-H*.32,rh,{c:G9_LA,a:'end'});
  if(rap)s+=g9L(O,M,{c:G9_LA,d:1,w:1.6})+g9L(V,M,{c:G9_VD,w:2.4})+g9T((V[0]+M[0])/2+12,(V[1]+M[1])/2-6,rap,{c:G9_VD,a:'start'});
  if(rl)s+=g9T((A[0]+B[0])/2,y+17,rl);
  if(rl2)s+=g9T((B[0]+C[0])/2+7,(B[1]+C[1])/2+13,rl2,{a:'start'});
  return s;
}
function g9Pir(rl,rh,rap,rl2){var c=100,H=112,e=Math.max(String(rl2||'').length*7.6-14,String(rap||'').length*7.6-14,0);
  return g9Svg(14+c*1.42+14+e,H+c*.14+c*.0+38,'Pirâmide'+(rl?': lado da base '+rl:'')+(rh?', altura '+rh:'')+(rap?', apótema da pirâmide '+rap:''),g9PirC(14,H+c*.14+18,c,H,rl,rh,rap,rl2));}
/* ---------- prisma ou pirâmide de base com N lados; ob = inclinação; hl = parte pintada ---------- */
function g9Solido(N,tipo,ob,hl,sr){
  var rx=54,ry=21,H=100,cx=74+(ob<0?-ob:0),cb=138,g0=N%2?90:N===4?62:90+180/N,B=[],T=[],k;
  if(N===3)g0=70;if(N===5)g0=68;if(N===6)g0=80;
  for(k=0;k<N;k++){var a=(g0+360*k/N)*Math.PI/180;B.push([cx+rx*Math.cos(a),cb+ry*Math.sin(a)]);T.push([cx+(ob||0)+rx*Math.cos(a),cb-H+ry*Math.sin(a)]);}
  var V=[cx+(ob||0),cb-H-14],piram=tipo==='piramide',s='',vis=[],area=function(P){var t=0;for(var j=0;j<P.length;j++){var q=P[(j+1)%P.length];t+=P[j][0]*q[1]-q[0]*P[j][1];}return t;};
  for(k=0;k<N;k++){var m=(k+1)%N;vis.push(area(piram?[B[k],B[m],V]:[B[k],B[m],T[m],T[k]])>0);}
  /* silhueta: pinta as faces visíveis e a tampa */
  for(k=0;k<N;k++)if(vis[k])s+=g9Pol(piram?[B[k],B[(k+1)%N],V]:[B[k],B[(k+1)%N],T[(k+1)%N],T[k]],{fo:.13});
  if(!piram)s+=g9Pol(T,{fo:.22});
  if(hl==='base')s+=g9Pol(B,{f:G9_LA,fo:.45});
  var fr=0,mel=-1;for(k=0;k<N;k++){var my=(B[k][1]+B[(k+1)%N][1])/2;if(vis[k]&&my>mel){mel=my;fr=k;}}
  if(hl==='face')s+=g9Pol(piram?[B[fr],B[(fr+1)%N],V]:[B[fr],B[(fr+1)%N],T[(fr+1)%N],T[fr]],{f:G9_LA,fo:.45});
  for(k=0;k<N;k++){
    var ant=(k+N-1)%N,p2=(k+1)%N;
    s+=vis[k]?g9L(B[k],B[p2],{c:G9_AZ,w:2.4}):g9L(B[k],B[p2],{d:1,w:1.5,op:.6});
    var v=vis[k]||vis[ant],ate=piram?V:T[k];
    s+=v?g9L(B[k],ate,{c:G9_AZ,w:2.4}):g9L(B[k],ate,{d:1,w:1.5,op:.6});
    if(!piram)s+=g9L(T[k],T[p2],{c:G9_AZ,w:2.4});
  }
  var p2f=(fr+1)%N,topo=piram?V:T[fr];
  if(hl==='aresta-base')s+=g9L(B[fr],B[p2f],{c:G9_LA,w:5});
  if(hl==='aresta-lateral')s+=g9L(B[fr],topo,{c:G9_LA,w:5});
  if(hl==='vertice')s+='<circle cx="'+g9f(piram?V[0]:T[fr][0])+'" cy="'+g9f(piram?V[1]:T[fr][1])+'" r="7" fill="'+G9_LA+'"/>';
  if(hl==='altura'){ /* do topo até o plano da base, com o canto de 90° marcado */
    var ax=piram?V[0]:cx+(ob||0),ay=piram?V[1]:cb-H,m2=[(B[fr][0]+B[p2f][0])/2,(B[fr][1]+B[p2f][1])/2];
    if(ob)s+=g9L([cx,cb],[ax,cb],{d:1,w:1.4});else s+=g9L([cx,cb],m2,{c:G9_LA,d:1,w:1.6});
    s+=g9L([ax,ay],[ax,cb],{c:G9_LA,w:3.4})+'<circle cx="'+g9f(ax)+'" cy="'+cb+'" r="3.4" fill="'+G9_LA+'"/>'+(piram?'':'<circle cx="'+g9f(ax)+'" cy="'+g9f(ay)+'" r="3.4" fill="'+G9_LA+'"/>')+'<path d="M'+g9f(ax+9)+' '+cb+' v-9 h-9" fill="none" stroke="'+G9_LA+'" stroke-width="1.5"/>';
  }
  return g9Svg(148+Math.abs(ob||0),170,(piram?'Pirâmide':'Prisma')+' de base com '+N+' lados'+(sr||''),s);
}
/* ---------- polígono regular com centro, apótema e raio ---------- */
function g9Reg(N,rl,rap,rr,tri){
  var R_=78,cx=96,cy=92,P=[],k,g0=90+180/N,s='';
  for(k=0;k<N;k++){var a=(g0+360*k/N)*Math.PI/180;P.push([cx+R_*Math.cos(a),cy+R_*Math.sin(a)]);}
  var ap=R_*Math.cos(Math.PI/N),M=[cx,cy+ap],b=cy+ap;
  s+=g9Pol(P,{c:G9_AZ});
  if(tri)P.forEach(function(p){s+=g9L([cx,cy],p,{w:1.3,d:1,op:.55});});
  if(rr)s+=g9L([cx,cy],P[N-1],{c:G9_VD})+g9T((cx+P[N-1][0])/2+7,(cy+P[N-1][1])/2-3,rr,{c:G9_VD,a:'start'});
  if(rap)s+=g9L([cx,cy],M,{c:G9_LA,w:2.8})+'<path d="M'+g9f(cx)+' '+g9f(b-9)+' h9 v9" fill="none" stroke="'+G9_LA+'" stroke-width="1.5"/>'+g9T(cx-6,cy+ap*.62,rap,{c:G9_LA,a:'end'});
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="3.2"/>';
  if(rl)s+=g9T(cx,b+17,rl);
  return g9Svg(192,Math.max(b,cy+R_*(N===3?.5:0))+26,'Polígono regular de '+N+' lados'+(rl?', lado '+rl:'')+(rap?', apótema '+rap:''),s);
}
/* ---------- dois sólidos semelhantes lado a lado ---------- */
function g9Semelhantes(tipo,k,a,b,a2,b2){
  var g=104,p=Math.max(40,g/k),s='',yb=132;
  if(tipo==='cubo'){s=g9CaixaC(p*.8,p*.8,p*.8,a,'','',16,yb)+g9CaixaC(g*.8,g*.8,g*.8,b,'','',16+p*1.3+34,yb);return g9Svg(16+p*1.3+34+g*1.3+16,yb+26,'Dois cubos semelhantes: arestas '+a+' e '+b,s);}
  if(tipo==='cone'){s=g9ConeC(p*.42,p,a,a2,'',14+Math.max(p*.42,36),yb-6)+g9ConeC(g*.42,g,b,b2,'',14+Math.max(p*.42,36)*2+34+g*.42,yb-6);return g9Svg(14+Math.max(p*.42,36)*2+34+g*.84+18,yb+28,'Dois cones semelhantes',s);}
  s=g9CilC(p*.36,p*.8,a,a2,14+Math.max(p*.36,20),yb-8)+g9CilC(g*.36,g*.8,b,b2,14+Math.max(p*.36,20)*2+62+g*.36,yb-8);
  return g9Svg(14+Math.max(p*.36,20)*2+62+g*.72+62,yb+14,'Dois cilindros semelhantes',s);
}
/* cone cortado por um plano paralelo à base, a uma fração da altura contada do vértice */
function g9ConeCorte(fr,ra,rb){
  var R_=60,H=122,cx=74,cb=138,s=g9ConeC(R_,H,'','','',cx,cb,fr),y0=cb-H,yc=y0+H*fr,x=cx+R_+16;
  var cota=function(xx,a,b,t,c){return g9L([xx,a],[xx,b],{c:c,w:1.8})+g9L([xx-4,a],[xx+4,a],{c:c,w:1.8})+g9L([xx-4,b],[xx+4,b],{c:c,w:1.8})+g9T(xx+8,(a+b)/2+4,t,{c:c,a:'start'});};
  s+=cota(x,y0,yc,ra,G9_LA)+cota(x+62,y0,cb,rb,G9_VD);
  return g9Svg(x+62+60,164,'Cone cortado por um plano paralelo à base',s);
}

/* ---------- alternativas erradas ---------- */
/* números: tira repetidas e a certa; completa somando e tirando o passo */
function g9Er(certa,cand,fmt,passo){
  var v=[],tc=fmt(certa),usa=function(x){if(v.length>=3||typeof x!=='number'||!isFinite(x)||x<=0)return;var t=fmt(x);if(t!==tc&&v.indexOf(t)<0)v.push(t);};
  cand.forEach(usa);for(var k=1;v.length<3&&k<60;k++){usa(certa+k*passo);usa(certa-k*passo);}
  return v;
}
/* textos prontos (coordenadas, nomes) */
function g9Et(certa,cand){var v=[];cand.forEach(function(t){if(v.length<3&&t!==certa&&v.indexOf(t)<0)v.push(t);});return v;}
