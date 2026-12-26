/* ================= PLANOS DE AULA (perfil do professor e dos alunos liberados) =================
   O conteúdo de cada aula fica em um arquivo src/aula_*.js (lista AULAS). Aqui ficam o relógio, as telas e a correção.
   Tudo o que acontece na aula (relógio, respostas, notas) fica salvo só neste aparelho.
   O aluno só abre a aula que tem o código dele em "alunos". Ele não vê o relógio, o intervalo nem as notas para o professor. */
var AU=null, AUT={}, AUH={}, AU_POS={};
var AU_DIAS=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
function auMinhas(){ return isProf()?AULAS:AULAS.filter(function(a){return (a.alunos||[]).indexOf(ST.me.id)>=0;}); }
function auAula(id){ var a=auMinhas().filter(function(a){return a.id===id;})[0]; return a&&!isProf()?Object.assign({},a,{blocos:a.blocos.filter(function(b){return b.telas[0].tipo!=='pausa';})}):a; }
function auChave(id){ return (MOCK?'demo-':'')+'plano-aula:'+id+(isProf()?'':':'+ST.me.id); }
function auNovo(){ return {v:1,hora:'',ini:null,t0:null,b:null,el:{},pos:0,x:{},r:{},t:{},livro:{}}; }
function auLe(id){ try{ var s=JSON.parse(localStorage.getItem(auChave(id))); if(s&&s.v===1) return Object.assign(auNovo(),s); }catch(e){} return auNovo(); }
function auSalva(){ if(!AU) return; try{ localStorage.setItem(auChave(AU.a.id),JSON.stringify(AU.s)); }catch(e){} }
function auAbre(id){ if(AU&&AU.a.id===id&&AU.u===ST.me.id) return true; var a=auAula(id); if(!a) return false; AU={a:a,u:ST.me.id,s:auLe(id),T:auTelas(a),i:0};
  var c=AU.s.posId?AU.T.filter(function(x){return x.t.id===AU.s.posId;})[0]:AU.T.filter(function(x){return x.t.tipo!=='video';})[AU.s.pos]; if(AU.s.pos&&c) AU.s.pos=AU.T.indexOf(c); return true; } // guarda a parte pelo nome: continua no lugar certo quando entram partes novas
function auTelas(a){ var T=[]; a.blocos.forEach(function(b,bi){ b.telas.forEach(function(t,ti){ T.push({b:b,bi:bi,ti:ti,t:t}); }); }); return T; }
function auMinTotal(a){ return a.blocos.reduce(function(s,b){return s+b.min;},0); }
function auDataCurta(a){ return a.data.slice(8,10)+'/'+a.data.slice(5,7); }
function auDiaSem(a){ return AU_DIAS[new Date(a.data+'T12:00:00').getDay()]; }
function auHM(m){ m=Math.round(m); return Math.floor(m/60)+'h'+String(m%60).padStart(2,'0'); }
function auDur(m){ return m%60===0?(m/60)+(m===60?' hora':' horas'):auHM(m); }
function auMS(ms){ var s=Math.max(0,Math.floor(ms/1000)); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }
function auPl(k,s,p){ return k+' '+(k===1?s:p); }

/* ---------- relógio ---------- */
var AU_LIM=3*3600*1000; // aparelho esquecido aberto: não conta
function auCorrido(){ var s=AU.s; if(!s.t0) return 0; var d=Date.now()-s.t0; return d>0&&d<AU_LIM?d:0; }
function auMsBloco(id){ return (AU.s.el[id]||0)+(AU.s.b===id?auCorrido():0); }
function auMsAula(){ return AU.a.blocos.reduce(function(t,b){return t+auMsBloco(b.id);},0); }
function auFecha(){ var s=AU.s; if(s.t0&&s.b) s.el[s.b]=(s.el[s.b]||0)+auCorrido(); s.t0=s.t0?Date.now():null; }
function auBloco(id){ var s=AU.s; if(s.b===id) return; auFecha(); s.b=id; auSalva(); }
A.auRelogio=function(){ var s=AU.s, b=AU.T[AU.i].b.id; if(s.t0){ auFecha(); s.t0=null; } else { if(!s.ini) s.ini=Date.now(); s.b=b; s.t0=Date.now(); } auSalva(); auBarra(); if(AU.T[AU.i].t.tipo!=='video') auTela(); auAcordado(); }; // no vídeo, redesenhar pararia o que está tocando
function auAcordado(){ /* não deixa a tela apagar durante a aula */
  try{ if(AU&&AU.s.t0&&document.querySelector('.au-bar')&&document.visibilityState==='visible'){ if(!AU.wl&&navigator.wakeLock) navigator.wakeLock.request('screen').then(function(w){ AU.wl=w; w.addEventListener('release',function(){AU.wl=null;}); }).catch(function(){}); } else if(AU&&AU.wl) AU.wl.release(); }catch(e){} }
document.addEventListener('visibilitychange',auAcordado);
setInterval(function(){ if(AU&&document.querySelector('.au-bar')) auTique(); },1000);
function auTique(){
  var b=AU.T[AU.i].b, ms=auMsBloco(b.id), tot=b.min*60000, on=!!AU.s.t0, el=document.getElementById('auClk'); if(!el) return;
  var cr=AU.T[AU.i].t.tipo==='simulado'&&auX().ini&&!auX().fim, h, cls='';
  if(cr){ var f=auX().ini+AU.T[AU.i].t.tempo*60000-Date.now(); h='<b>'+auMS(f)+'</b> '+(f>0?'para entregar':'tempo esgotado'); if(f<=0) cls='late'; else if(f<120000) cls='warn'; }
  else if(!isProf()) h='Bloco <b>'+(AU.T[AU.i].bi+1)+'</b> de '+AU.a.blocos.length;
  else if(ms>tot+999){ h='<b>+'+auMS(ms-tot)+'</b> além dos '+b.min+' min'; cls='late'; }
  else { h='<b>'+auMS(ms)+'</b> de '+b.min+' min'; if(tot-ms<120000&&ms>0) cls='warn'; }
  el.className='au-clk '+cls+(on||cr||!isProf()?'':' off'); el.innerHTML=h;
  var t=document.getElementById('auTot'); if(t&&isProf()) t.textContent=on||auMsAula()?'Aula '+auHM(auMsAula()/60000)+' de '+auHM(auMinTotal(AU.a)):'Relógio parado';
  var seg=document.getElementById('auSeg'); if(seg) seg.style.width=(isProf()?Math.min(100,100*ms/tot):100*(AU.T[AU.i].ti+1)/b.telas.length)+'%';
  var g=document.getElementById('auGrande'); if(g){ var r=tot-ms; g.textContent=r>=0?auMS(r):'+'+auMS(-r); g.className='au-grande'+(r<0?' late':''); }
}

/* ---------- lista de planos ---------- */
function auCartao(a,hj){ return '<a class="item" style="text-decoration:none;align-items:center" href="#/plano-aula/'+a.id+'"><span class="au-dia"><b>'+a.data.slice(8,10)+'</b>'+fmtData(a.data).replace(/^\d+\s*(de\s*)?/,'')+'</span><div class="grow">'+(hj?'<span class="badge">Aula de hoje</span> ':'')+'<b>'+a.titulo+'</b><span class="small muted">'+(isProf()?a.tipo+' · '+a.ano+' · '+auDur(auMinTotal(a)):a.conteudo)+'</span></div>'+ic('book','#0E1B3D',22)+'</a>'; }
function auPainel(){ var h=isoDate(hoje()), L=AULAS.filter(function(a){return a.data===h;}); return L.length?'<div class="stack" style="margin-top:12px">'+L.map(function(a){return auCartao(a,1);}).join('')+'</div>':''; }
function auInicio(){ var h=isoDate(hoje()), L=auMinhas(); return L.length?'<h2>Aula com o professor</h2><div class="stack">'+L.slice().sort(function(x,y){return x.data<y.data?1:-1;}).map(function(a){return auCartao(a,a.data===h);}).join('')+'</div>':''; }
function vPlanosAula(){
  if(!isProf()){ location.hash='#/inicio'; return; }
  var tipos=[]; AULAS.forEach(function(a){ if(tipos.indexOf(a.tipo)<0) tipos.push(a.tipo); }); var hj=isoDate(hoje());
  page({aula:1,title:'Plano de aula',back:'#/painel',nav:'painel',body:tipos.map(function(t){ return '<h2>'+t+'</h2><div class="stack">'+AULAS.filter(function(a){return a.tipo===t;}).sort(function(x,y){return x.data<y.data?1:-1;}).map(function(a){return auCartao(a,a.data===hj);}).join('')+'</div>'; }).join('')||'<p class="empty">Nenhum plano de aula ainda.</p>'});
}

/* pastinha com todos os vídeos da aula: primeiro os que abrem os blocos, depois os de resolução */
function auPasta(a){ var V=AU.T.map(function(c,i){return {t:c.t,i:i,r:c.ti?1:0};}).filter(function(v){return v.t.tipo==='video';}).sort(function(x,y){return x.r-y.r||x.i-y.i;}); return V.length?'<details class="au-pasta"><summary><span class="ico" aria-hidden="true">📁</span><span class="grow"><b>Vídeos da aula</b><span class="small muted">'+auPl(V.length,'vídeo','vídeos')+' · toque para abrir</span></span></summary><div class="stack">'+V.map(function(v){return '<a class="item" href="#/plano-aula/'+a.id+'/'+v.i+'"><span class="play" aria-hidden="true">▶</span><b class="grow">'+v.t.t+'</b><span class="small muted">'+v.t.dur+'</span></a>';}).join('')+'</div></details>':''; }

/* ---------- roteiro da aula ---------- */
function vAula(id){
  if(!auAbre(id)){ location.hash='#/plano-aula'; return; }
  var a=AU.a, s=AU.s, tot=auMinTotal(a), ini=s.hora||(s.ini?new Date(s.ini).toTimeString().slice(0,5):''), ac=0, base=ini?(+ini.slice(0,2))*60+ +ini.slice(3,5):null;
  var hora=function(m){ if(base==null) return auHM(m); var x=(base+m)%1440; return String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0'); };
  var pf=isProf(), h='<div class="hero"><p style="font-weight:800;color:var(--accent)">'+a.tipo+' · '+auDiaSem(a)+', '+auDataCurta(a)+'</p><h1 style="margin-top:4px">'+a.titulo+'</h1><p>'+a.ano+' · '+a.conteudo+(pf?' · '+auDur(tot):'')+'</p>'+
    '<button class="btn gold block" style="margin-top:14px" data-a="auComecar">'+(s.ini?'Continuar a aula':'Começar a aula')+'</button></div>';
  h+=auPlacar()+auPasta(a);
  h+='<div class="row wrap" style="justify-content:space-between;margin-top:20px"><h2 style="margin:0">Roteiro</h2>'+(pf?'<label class="row au-hora" for="auHora">Começa às <input id="auHora" type="time" value="'+esc(ini)+'" data-change="auHora"></label>':'')+'</div>';
  var prim=0, cur=s.ini?AU.T[Math.min(s.pos,AU.T.length-1)].bi:-1;
  h+='<ol class="au-rot">'+a.blocos.map(function(b,bi){ var ex=b.telas.reduce(function(k,t){return k+(t.exs||t.qs||[]).length;},0), i0=prim; prim+=b.telas.length;
    var l='<li class="'+(bi<cur?'feito':bi===cur?'atual':'')+(b.telas[0].tipo==='pausa'?' pausa':'')+'" style="min-height:'+(pf?Math.max(74,Math.round(b.min*2.8)):74)+'px"><span class="au-h">'+(pf?hora(ac):bi+1)+'</span><a href="#/plano-aula/'+a.id+'/'+i0+'"><b>'+b.nome+'</b><span class="small muted">'+b.resumo+'</span><span class="small au-meta">'+[pf?b.min+' min':'',b.telas.some(function(t){return t.tipo==='video';})?'vídeo':'',ex?ex+' questões':'',b.pag||''].filter(Boolean).join(' · ')+'</span></a></li>'; ac+=b.min; return l; }).join('')+
    '<li class="fim"><span class="au-h">'+(pf?hora(ac):'')+'</span><span class="muted">Fim da aula</span></li></ol>';
  h+='<div class="card" style="margin-top:6px"><b>'+(pf?'Para levar':'Separe antes de começar')+'</b><div class="small muted" style="margin-top:2px">'+a.levar.join(' · ')+'</div></div>'+(!pf?'':
    '<details class="au-prof"><summary>Como conduzir as '+auDur(tot)+'</summary><p>Divida mais ou menos assim: 30% você explicando, 30% resolvendo junto e 40% ele resolvendo sozinho. O que importa é ver se ele escolhe a fórmula sem dica.</p><p>Cada bloco de conteúdo começa com um vídeo de uns 8 minutos, que não está somado no tempo. Passe inteiro, só um trecho, ou toque em Próxima para pular.</p><p>Se um bloco passar do tempo, pule as questões de Treino e Desafio. As Essenciais vêm sempre primeiro.</p><p>Os exercícios do livro aparecem no fim de cada bloco, com lugar para marcar os que vocês fizeram.</p></details>');
  if(s.ini||Object.keys(s.r).length||Object.keys(s.x).length) h+='<button class="btn ghost block" style="margin-top:14px" data-a="auZerar">'+(pf?'Zerar esta aula (relógio, respostas e notas)':'Apagar minhas respostas e recomeçar')+'</button>';
  page({aula:1,title:'Aula '+auDataCurta(a),sub:a.tipo,back:pf?'#/plano-aula':'#/inicio',nav:pf?'painel':'inicio',body:h});
}
CHANGE.auHora=function(el){ AU.s.hora=el.value; auSalva(); vAula(AU.a.id); };
A.auComecar=function(){ var s=AU.s, i=s.ini?Math.min(s.pos,AU.T.length-1):0; if(!s.ini) s.ini=Date.now(); if(!s.t0&&isProf()){ s.b=AU.T[i].b.id; s.t0=Date.now(); } auSalva(); location.hash='#/plano-aula/'+AU.a.id+'/'+i; };
A.auZerar=function(){ if(!confirmar(isProf()?'Zerar o relógio, as respostas e as notas desta aula? O conteúdo continua aqui.':'Apagar suas respostas e notas desta aula? O conteúdo continua aqui.')) return; var hr=AU.s.hora; AU.s=auNovo(); AU.s.hora=hr; auSalva(); vAula(AU.a.id); window.scrollTo(0,0); toast('Aula zerada'); };

/* ---------- resultados ---------- */
function auNivel(){ var t=AU.T.filter(function(x){return x.t.tipo==='nivel';})[0]; if(!t) return null; var x=AU.s.x[t.t.id]; if(!x||!x.res||x.res.length<t.t.qs.length) return null;
  var ac=x.res.filter(function(r,k){return r===t.t.qs[k].a;}).length; return {ac:ac,n:t.t.qs.length,rota:ac>=7?'avanca':ac>=5?'pontual':'base'}; }
function auBlocoEx(b){ var n=0, ac=0; b.telas.forEach(function(t){ if(t.tipo==='exs') t.exs.forEach(function(e){ var r=AU.s.r[e.id]; if(r&&r.f1!==undefined){ n++; if(r.f1) ac++; } }); }); return {n:n,ac:ac}; }
function auSimT(){ return AU.T.filter(function(x){return x.t.tipo==='simulado';})[0]; }
function auSimNota(){ var q=auSimT(); if(!q) return null; var x=AU.s.x[q.t.id]; if(!x||!x.fim) return null; return q.t.qs.reduce(function(s,e){return s+auSimPts(x,e);},0); }
function auSimPts(x,e){ if(x.pts&&x.pts[e.id]!==undefined) return x.pts[e.id]; return e.c.reduce(function(s,c,k){return s+(auCampoOk(e.id,c,k).ok?c.pts:0);},0); }
function auFaixa(nt){ return nt>=9?'Excelente domínio dos conteúdos avaliados':nt>=7?'Bom domínio, com ajustes pontuais':nt>=5?'Necessita de revisão direcionada':'Necessita reforçar os fundamentos'; }
function auNum1(v){ return String(v).replace('.',','); }
function auPlacar(){ var nv=auNivel(), nt=auSimNota(), n=0, ac=0; AU.a.blocos.forEach(function(b){var e=auBlocoEx(b);n+=e.n;ac+=e.ac;}); if(!nv&&nt===null&&!n) return '';
  return '<div class="stats au-3" style="margin-top:12px"><div class="stat"><b>'+(nv?nv.ac+'/'+nv.n:'—')+'</b><span>nivelamento</span></div><div class="stat"><b>'+(n?ac+'/'+n:'—')+'</b><span>exercícios de primeira</span></div><div class="stat"><b>'+(nt===null?'—':auNum1(nt))+'</b><span>nota do simulado</span></div></div>'; }

/* ---------- tela da aula ---------- */
function vAulaTela(id,i){
  if(!auAbre(id)){ location.hash='#/plano-aula'; return; }
  i=Math.max(0,Math.min(AU.T.length-1,parseInt(i,10)||0)); var c=AU.T[i], s=AU.s; AU.i=i; if(!isProf()){ if(!s.ini) s.ini=Date.now(); logEv('aula',id+':'+c.b.id,{titulo:AU.a.titulo,bloco:c.b.nome},30); } if(s.ini){ s.pos=i; s.posId=c.t.id; } if(s.t0) auBloco(c.b.id); auSalva();
  page({aula:1,title:c.b.nome,sub:(isProf()?AU.a.tipo+' '+auDataCurta(AU.a)+' · parte ':'Parte ')+(c.ti+1)+' de '+c.b.telas.length,back:'#/plano-aula/'+id,nav:'',body:'<div id="auT"></div>'});
  var bar=document.createElement('div'); bar.className='au-bar'; document.querySelector('.top').insertAdjacentElement('afterend',bar);
  var nav=document.querySelector('.nav'), ult=i===AU.T.length-1, troca=!ult&&AU.T[i+1].b!==c.b;
  nav.outerHTML='<nav class="nav au-foot" aria-label="Andar na aula"><button class="btn ghost" data-a="auIr" data-v="'+(i-1)+'"'+(i===0?' disabled':'')+' aria-label="Parte anterior">←</button>'+(c.b.semFormula?'':'<button class="btn ghost" data-a="auFormulas">Fórmulas</button>')+'<button class="btn primary" style="flex:1" data-a="auIr" data-v="'+(ult?'fim':i+1)+'">'+(ult?'Voltar ao roteiro':troca?esc(AU.T[i+1].b.nome)+'&nbsp;→':'Próxima&nbsp;→')+'</button></nav>';
  document.getElementById('main').className='au-main';
  auBarra(); auTela(); auAcordado();
}
A.auIr=function(el){ var v=el.dataset.v; if(v==='fim'){ location.hash='#/plano-aula/'+AU.a.id; return; } location.replace('#/plano-aula/'+AU.a.id+'/'+v); };
function auBarra(){ var b=document.querySelector('.au-bar'); if(!b) return; var c=AU.T[AU.i], on=!!AU.s.t0;
  b.innerHTML='<div class="au-regua" aria-hidden="true">'+AU.a.blocos.map(function(x,k){ return '<i style="flex-grow:'+x.min+'" class="'+(k<c.bi?'feito':'')+'">'+(k===c.bi?'<s id="auSeg"></s>':'')+'</i>'; }).join('')+'</div><div class="au-lin"><span id="auClk" class="au-clk" role="timer"></span><span id="auTot" class="small muted"></span>'+(isProf()?'<button class="btn sm '+(on?'ghost':'gold')+'" data-a="auRelogio">'+(on?'Pausar':'Ligar relógio')+'</button>':'')+'</div>'; auTique(); }
function auJunto(h){ return h.replace(/\((−?[\d.,]+[,;]) (−?[\d.,]+)\)/g,'($1&nbsp;$2)').replace(/ →/g,'&nbsp;→'); } // par ordenado e seta não quebram de linha
function auX(){ var id=AU.T[AU.i].t.id; return AU.s.x[id]||(AU.s.x[id]={}); }
var AU_MODO={Juntos:'Passo a passo',Sozinho:'Sua vez'}; // o aluno estuda sem o professor ao lado
function auTela(){ var c=AU.T[AU.i], t=c.t, el=document.getElementById('auT'); if(!el) return; var x=auX();
  el.innerHTML=auJunto('<div class="row wrap" style="gap:8px"><span class="badge">'+(isProf()?t.modo:AU_MODO[t.modo]||t.modo)+'</span><span class="small muted" style="font-weight:700">'+[t.dur?t.dur+' min':isProf()?t.min+' min':'',c.b.pag||''].filter(Boolean).join(' · ')+'</span></div><h1 style="margin-top:8px">'+t.t+'</h1>'+AUT[t.tipo](t,x)+(t.prof&&isProf()?'<details class="au-prof"><summary>Para o professor</summary><p>'+t.prof+'</p></details>':''));
  if(AU_POS[t.tipo]) AU_POS[t.tipo](t,x); }
/* todo botão da aula passa por aqui: data-a="au" data-h="nome" */
A.au=function(el,e){ var f=AUH[el.dataset.h]; if(!f||!AU) return; var r=f(el,auX(),AU.T[AU.i].t,e); auSalva(); if(r!==false) auTela(); };
A.auFormulas=function(){ var bs=AU.a.blocos, c=AU.T[AU.i], f=AU.a.formulas, vis=[], ks=[]; bs.slice(0,c.bi+1).reverse().forEach(function(b){ var k=b.form||b.id; if(f[k]&&ks.indexOf(k)<0){ ks.push(k); vis.push(f[k]); } });
  sheet('Fórmulas',vis.map(function(g){ return '<h3 style="margin-top:6px">'+g.t+'</h3><div class="au-form">'+g.l.map(function(l){return '<div><span>'+l[0]+'</span><b>'+l[1]+'</b></div>';}).join('')+'</div>'+(g.x?'<p class="small" style="font-weight:700">'+g.x+'</p>':''); }).join('')); };

/* ---------- respostas digitadas ---------- */
function auN(s){ s=String(s==null?'':s).replace(/[−–—]/g,'-').replace(/\s+/g,''); var m=/-?\d[\d.,]*/.exec(s); if(!m) return NaN; s=m[0].replace(/[.,]+$/,'');
  if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); else if(/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(s)) s=s.replace(/\./g,''); return parseFloat(s); }
function auIgual(a,b){ return Math.abs(a-b)<0.005; }
function auTx(id,k,j){ return AU.s.t[id+'.'+k+(j===undefined?'':'.'+j)]||''; }
function auCampoOk(id,c,k){ /* {ok, vazio, dica} */
  if(c.par){ var a=auN(auTx(id,k,0)), b=auN(auTx(id,k,1)); if(isNaN(a)||isNaN(b)) return {ok:false,vazio:true}; if(auIgual(a,c.par[0])&&auIgual(b,c.par[1])) return {ok:true}; if(auIgual(a,c.par[1])&&auIgual(b,c.par[0])) return {ok:false,dica:'Os números estão certos, mas trocados. Primeiro o x, depois o y.'};
    for(var q in (c.e||{})){ var z=q.split(';'); if(auIgual(a,+z[0])&&auIgual(b,+z[1])) return {ok:false,dica:c.e[q]}; } return {ok:false}; }
  var v=auN(auTx(id,k)); if(isNaN(v)) return {ok:false,vazio:true}; if(auIgual(v,c.v)) return {ok:true}; for(var w in (c.e||{})) if(auIgual(v,+w)) return {ok:false,dica:c.e[w]}; return {ok:false}; }
function auF(v){ return n(v).replace(/^(−?\d)(\d{3})(?=,|$)/,'$1.$2'); } // 1.000 com ponto, como no resto da aula
function auCerta(c){ return c.par?'('+n(c.par[0])+', '+n(c.par[1])+')':auF(c.v)+(c.u?(c.u[0]==='√'?'':' ')+c.u:''); }
function auCertaTxt(e){ return e.c.length===1?auCerta(e.c[0]):e.c.map(function(c){return c.l+': '+auCerta(c);}).join('<br>'); }
function auDada(e){ return e.c.map(function(c,k){ var v=c.par?(auTx(e.id,k,0)||auTx(e.id,k,1)?'('+(auTx(e.id,k,0)||'?')+', '+(auTx(e.id,k,1)||'?')+')':''):auTx(e.id,k); return (e.c.length>1?c.l+': ':'')+(v?esc(v)+(c.par||!c.u?'':(c.u[0]==='√'?'':' ')+c.u):'em branco'); }).join('<br>'); }
function auCampos(e,o){ o=o||{}; var inp=function(k,j,c){ var ch=e.id+'.'+k+(j===undefined?'':'.'+j), est=o.marca?(auCampoOk(e.id,c,k).ok?' ok':' bad'):''; return '<input class="au-in'+est+'" inputmode="decimal" autocomplete="off" data-auc="'+ch+'" value="'+esc(AU.s.t[ch]||'')+'"'+(o.off?' disabled':'')+' aria-label="'+esc(strip(c.l))+(j===undefined?'':j?', y':', x')+'">'; };
  var sin=function(k,j){ return o.off?'':'<button type="button" class="au-sin" data-a="auSinal" data-v="'+e.id+'.'+k+'.'+j+'" aria-label="Trocar o sinal">±</button>'; };
  return '<div class="au-campos">'+e.c.map(function(c,k){ return '<div class="au-campo'+(c.par?' par':'')+'"><span class="lb">'+c.l+'</span>'+(c.par?'<span class="px">(</span>'+inp(k,0,c)+sin(k,0)+'<span class="px">,</span>'+inp(k,1,c)+sin(k,1)+'<span class="px">)</span>':inp(k,undefined,c)+(c.u?'<span class="un">'+c.u+'</span>':''))+'</div>'; }).join('')+'</div>'; }
document.addEventListener('input',function(e){ var d=e.target.dataset; if(d&&d.auc&&AU){ AU.s.t[d.auc]=e.target.value; auSalva(); } });
A.auSinal=function(el){ var i=$app.querySelector('[data-auc="'+el.dataset.v+'"]'); if(!i) return; var v=i.value.trim(); i.value=/^[-−]/.test(v)?v.slice(1):'−'+v; AU.s.t[el.dataset.v]=i.value; auSalva(); i.focus(); };
function auResol(e){ return ansHTML({a:auCertaTxt(e),s:e.s})+(e.f?'<div class="au-fig">'+e.f+'</div>':''); }
/* exercício completo: enunciado, campos, conferência, dica e resolução */
function auEx(e,o){ o=o||{}; var r=AU.s.r[e.id]||{}, fim=r.ok||r.vis;
  return '<div class="qtext">'+e.q+'</div><form data-form="auConfere" data-id="'+e.id+'">'+auCampos(e,{off:fim,marca:r.m&&!r.vis||r.ok})+(fim?'':'<button class="btn primary block" style="margin-top:12px">Conferir</button>')+'</form>'+
    (r.ok?'<div class="okmsg">'+(r.f1?'Acertou de primeira!':'Isso, acertou!')+'</div>':r.vis?'<div class="err">Vamos ver juntos como faz.</div>':r.msg?'<div class="err">'+r.msg+'</div>':'')+
    (r.dica&&!fim&&e.dica?'<div class="tip" style="margin-top:10px"><b>Dica:</b> '+e.dica+'</div>':'')+
    (fim?auResol(e)+'<button class="btn sm ghost" style="margin-top:10px" data-a="au" data-h="refaz" data-v="'+e.id+'">Fazer de novo</button>':'<div class="row wrap" style="margin-top:10px">'+(e.dica&&!r.dica?'<button class="btn sm ghost" data-a="au" data-h="dica" data-v="'+e.id+'">Dica</button>':'')+'<button class="btn sm ghost" data-a="au" data-h="resol" data-v="'+e.id+'">Ver a resolução</button></div>'); }
function auAcha(id){ var f=null; AU.T.forEach(function(c){ (c.t.exs||[]).forEach(function(e){ if(e.id===id) f=e; }); if(c.t.tipo==='nivel') c.t.qs.forEach(function(q){ if(q.id+'r'===id) f=auRev(q); }); }); return f; }
function auRev(q){ return {id:q.id+'r',q:q.r.q,c:q.r.c,s:q.r.s}; }
FORMS.auConfere=function(f){ var e=auAcha(f.dataset.id); if(!e) return; var r=AU.s.r[e.id]||(AU.s.r[e.id]={}), R_=e.c.map(function(c,k){return auCampoOk(e.id,c,k);});
  if(R_.some(function(x){return x.vazio;})){ r.msg='Preencha '+(e.c.length>1||e.c[0].par?'todos os campos':'a resposta')+' com números.'; r.m=0; auSalva(); return auTela(); }
  var ok=R_.every(function(x){return x.ok;}); if(r.f1===undefined) r.f1=ok; r.m=1; r.ok=ok;
  if(!ok){ var d=R_.filter(function(x){return x.dica;})[0], par=R_.some(function(x){return x.ok;}); r.msg=(par?'Uma parte está certa. ':'')+(d?d.dica:'Ainda não é isso. Confira as contas e tente de novo.'); }
  if(document.activeElement) document.activeElement.blur(); auSalva(); auTela(); if(ok) confete(); };
AUH.dica=function(el){ var r=AU.s.r[el.dataset.v]||(AU.s.r[el.dataset.v]={}); r.dica=1; };
AUH.resol=function(el){ var r=AU.s.r[el.dataset.v]||(AU.s.r[el.dataset.v]={}); r.vis=1; if(r.f1===undefined) r.f1=false; };
AUH.refaz=function(el){ var id=el.dataset.v, r=AU.s.r[id]; AU.s.r[id]={f1:r&&r.f1}; Object.keys(AU.s.t).forEach(function(k){ if(k.indexOf(id+'.')===0) delete AU.s.t[k]; }); };

/* ================= TIPOS DE TELA ================= */
/* quiz de nivelamento: não mostra certo/errado até o fim */
AUT.nivel=function(t,x){ x.res=x.res||[]; var k=x.res.length;
  if(k<t.qs.length){ var q=t.qs[k], op=R(hashStr(q.id)).sh([q.a].concat(q.o.map(function(o){return o[0];})));
    return '<div class="card"><div class="row" style="justify-content:space-between"><span class="qnum">PERGUNTA '+(k+1)+' DE '+t.qs.length+'</span><span class="small muted">sem calculadora</span></div><div class="progress"><i style="width:'+(100*k/t.qs.length)+'%"></i></div><div class="qtext au-grd">'+q.q+'</div><div class="stack" style="margin-top:14px">'+op.map(function(o){return '<button class="btn ghost block opt" data-a="au" data-h="nivel" data-v="'+esc(o)+'">'+o+'</button>';}).join('')+'<button class="btn ghost block opt" style="color:var(--muted)" data-a="au" data-h="nivel" data-v="?">Não sei</button></div>'+(k?'<button class="btn sm ghost" style="margin-top:12px" data-a="au" data-h="nivelVolta">← Pergunta anterior</button>':'')+'</div>'; }
  var nv=auNivel(), er=t.qs.filter(function(q,j){return x.res[j]!==q.a;});
  var R_={avanca:['Pode avançar normalmente','A base que a aula pede está firme.'],pontual:['Revise só o que ficou para trás','Resolva os cartões abaixo antes de seguir.'],base:['Comece pelos fundamentos','Resolva os cartões abaixo com calma. As questões de Desafio ficam guardadas nos exercícios.']}[nv.rota];
  var h='<div class="card" style="text-align:center"><div class="au-nota">'+nv.ac+' <small>de '+nv.n+'</small></div><b style="font-size:18px">'+R_[0]+'</b><p class="muted" style="margin:4px 0 0">'+R_[1]+'</p><div class="au-bol">'+t.qs.map(function(q,j){var ok=x.res[j]===q.a;return '<span class="'+(ok?'ok':'bad')+'" title="'+q.tema+'">'+(ok?'✓':'✗')+'</span>';}).join('')+'</div></div>';
  if(er.length) h+='<h2>Para recuperar agora</h2><div class="stack">'+er.map(function(q){ var m=x.res[t.qs.indexOf(q)], why=(q.o.filter(function(o){return o[0]===m;})[0]||[])[1]; return '<div class="card"><span class="badge gray">'+q.tema+'</span><p style="margin:8px 0 0;font-weight:700">'+q.q+'</p><p class="small muted" style="margin:2px 0 8px">'+(m==='?'?(isProf()?'Respondeu':'Você respondeu')+' que não sabia.':(isProf()?'Marcou ':'Você marcou ')+m+'. '+(why||''))+' Vai usar em: '+q.uso+'.</p><div class="tip">'+q.rev+'</div><div style="margin-top:14px">'+auEx(auRev(q))+'</div></div>'; }).join('')+'</div>';
  else h+='<div class="okmsg">Acertou tudo. Siga para o plano cartesiano!</div>';
  return h+'<button class="btn ghost block" style="margin-top:12px" data-a="au" data-h="nivelRefaz">Refazer o quiz</button>'; };
AUH.nivel=function(el,x){ x.res.push(el.dataset.v); window.scrollTo(0,0); };
AUH.nivelVolta=function(el,x){ x.res.pop(); };
AUH.nivelRefaz=function(el,x,t){ x.res=[]; t.qs.forEach(function(q){ delete AU.s.r[q.id+'r']; Object.keys(AU.s.t).forEach(function(k){ if(k.indexOf(q.id+'r.')===0) delete AU.s.t[k]; }); }); };

/* explicação com desenho que muda conforme o botão */
AUT.mostra=function(t,x){ var k=x.k||0, it=t.itens[k]; return '<div class="chips au-chips" role="group">'+t.itens.map(function(i,j){return '<button class="chip'+(j===k?' on':'')+'" data-a="au" data-h="mostra" data-v="'+j+'">'+i.t+'</button>';}).join('')+'</div><div class="card au-duo" style="margin-top:12px"><div class="au-fig">'+it.f+'</div><div class="au-fala">'+it.d+'</div></div>'; };
AUH.mostra=function(el,x){ x.k=+el.dataset.v; };

/* plano cartesiano em que se toca */
function auPlano(o){ var u=30, L=o.lim, m=16, W=(L[1]-L[0])*u+2*m, H=(L[3]-L[2])*u+2*m, X=function(v){return m+(v-L[0])*u;}, Y=function(v){return m+(L[3]-v)*u;}, h='', k;
  for(k=L[0];k<=L[1];k++) h+='<line x1="'+X(k)+'" y1="'+m+'" x2="'+X(k)+'" y2="'+(H-m)+'" stroke="#D5DDF0"/>';
  for(k=L[2];k<=L[3];k++) h+='<line x1="'+m+'" y1="'+Y(k)+'" x2="'+(W-m)+'" y2="'+Y(k)+'" stroke="#D5DDF0"/>';
  if(o.G) h+=g9Pol(o.G.map(function(p){return [X(p[0]),Y(p[1])];}),{c:G9_AZ});
  h+=g9L([m,Y(0)],[W-m+6,Y(0)],{w:1.8})+g9L([X(0),H-m],[X(0),m-6],{w:1.8})+g9T(W-m-2,Y(0)+17,'x')+g9T(X(0)-13,m+8,'y');
  for(k=L[0]+1;k<L[1];k++) if(k) h+=g9T(X(k),Y(0)+14,n(k),{s:11,c:G9_CZ,w:600}); for(k=L[2]+1;k<L[3];k++) if(k) h+=g9T(X(0)-6,Y(k)+4,n(k),{s:11,c:G9_CZ,w:600,a:'end'});
  (o.S||[]).forEach(function(s){ h+=g9L([X(s.a[0]),Y(s.a[1])],[X(s.b[0]),Y(s.b[1])],{c:s.c,w:s.w||3,d:s.d}); if(s.t) h+=g9T((X(s.a[0])+X(s.b[0]))/2+(s.dx||0),(Y(s.a[1])+Y(s.b[1]))/2+(s.dy||0)+5,s.t,{c:s.c,s:15}); });
  (o.P||[]).forEach(function(p){ h+='<circle cx="'+X(p.p[0])+'" cy="'+Y(p.p[1])+'" r="'+(p.r||6.5)+'" fill="'+(p.c||G9_LA)+'" stroke="#fff" stroke-width="1.6"/>'; if(p.t) h+=g9T(X(p.p[0])+(p.dx===undefined?12:p.dx),Y(p.p[1])-10,p.t,{s:16}); });
  return '<svg class="au-toque" viewBox="0 0 '+W+' '+H+'" data-a="au" data-h="'+o.h+'" data-u="'+u+'" data-m="'+m+'" data-x0="'+L[0]+'" data-y1="'+L[3]+'" data-x1="'+L[1]+'" data-y0="'+L[2]+'" role="img" aria-label="Plano cartesiano para tocar"><g font-weight="700" font-size="13" fill="currentColor">'+h+'</g></svg>'; }
function auPonto(el,e){ var b=el.getBoundingClientRect(), d=el.dataset, k=el.viewBox.baseVal.width/b.width, x=Math.round(((e.clientX-b.left)*k-d.m)/d.u)+ +d.x0, y= +d.y1-Math.round(((e.clientY-b.top)*k-d.m)/d.u); return [Math.max(+d.x0,Math.min(+d.x1,x))+0,Math.max(+d.y0,Math.min(+d.y1,y))+0]; }

AUT.marcar=function(t,x){ var k=x.k||0, feitos=t.pts.slice(0,k), P=feitos.map(function(p){return {p:p.p,t:p.l,dx:p.p[0]>0?13:-13};}), todos=k>=t.pts.length; if(x.er) P.push({p:x.er,c:'#C62828'});
  var h='<div class="au-duo"><div class="card au-fig">'+auPlano({lim:[-5,5,-5,5],h:'marcar',P:P,G:todos?t.pts.map(function(p){return p.p;}):null})+'</div><div class="card">';
  if(!todos){ var a=t.pts[k]; h+='<span class="qnum">PONTO '+(k+1)+' DE '+t.pts.length+'</span><div class="qtext au-grd">Toque no lugar do ponto '+a.l+g9P(a.p)+'</div>'+(x.er?'<div class="err">Você tocou em '+g9P(x.er)+'. '+(x.er[0]===a.p[1]&&x.er[1]===a.p[0]?'Trocou x por y: o primeiro número anda na horizontal.':'Ande '+Math.abs(a.p[0])+' para a '+(a.p[0]>0?'direita':'esquerda')+' e depois '+Math.abs(a.p[1])+' para '+(a.p[1]>0?'cima':'baixo')+'.')+'</div>':k?'<div class="okmsg">Certo! '+t.pts[k-1].l+' está marcado.</div>':'<p class="muted" style="margin-bottom:0">Comece na origem. Primeiro o x, depois o y.</p>'); }
  else { x.q=x.q||{}; h+='<b>Em qual quadrante está cada ponto?</b><div class="au-quad">'+t.pts.map(function(p,j){ return '<div><span>'+p.l+g9P(p.p)+'</span><span class="ops">'+[1,2,3,4].map(function(v){ var m=x.q[j]===v; return '<button class="'+(m?(v===p.q?'ok':'bad'):'')+'" data-a="au" data-h="quad" data-j="'+j+'" data-v="'+v+'" aria-label="'+p.l+' no '+v+'º quadrante">'+v+'º</button>'; }).join('')+'</span></div>'; }).join('')+'</div>';
    h+='<b style="display:block;margin-top:16px">'+t.fig.q+'</b><div class="row wrap" style="margin-top:8px">'+t.fig.o.map(function(o){return '<button class="btn sm '+(x.fg===o?(o===t.fig.a?'on-ok':'on-bad'):'ghost')+'" data-a="au" data-h="figq" data-v="'+o+'">'+o+'</button>';}).join('')+'</div>'+(x.fg===t.fig.a?'<div class="okmsg" style="font-weight:600">'+t.fig.d+'</div>':x.fg?'<div class="err">Conte os lados: AB e BC têm a mesma medida?</div>':'')+'<button class="btn sm ghost" style="margin-top:14px" data-a="au" data-h="marcarRe">Marcar de novo</button>'; }
  return h+'</div></div>'; };
AUH.marcar=function(el,x,t,e){ var k=x.k||0; if(k>=t.pts.length) return false; var p=auPonto(el,e), a=t.pts[k].p; if(p[0]===a[0]&&p[1]===a[1]){ x.k=k+1; x.er=null; } else x.er=p; };
AUH.quad=function(el,x){ x.q[el.dataset.j]=+el.dataset.v; };
AUH.figq=function(el,x){ x.fg=el.dataset.v; };
AUH.marcarRe=function(el,x){ x.k=0; x.er=null; x.q={}; x.fg=null; };

/* resolução guiada: uma pergunta de cada vez */
AUT.guiado=function(t,x){ var k=x.k||0, todos=[], f=t.f; t.partes.forEach(function(p,pi){ p.passos.forEach(function(q,qi){ todos.push({q:q,pi:pi,t:qi===0?p.t:''}); }); });
  todos.slice(0,k).forEach(function(s){ if(s.q.f) f=s.q.f; });
  var num=0, h='<div class="au-duo"><div class="card au-gruda"><div class="qtext" style="font-size:18px">'+t.q+'</div><div class="au-fig">'+f+'</div></div><div>';
  todos.slice(0,k+1).forEach(function(s,j){ num=s.t||j===0?1:num+1; if(s.t) h+='<h3 class="au-parte">'+s.t+'</h3>';
    h+='<div class="au-passo'+(j<k?' feito':'')+'"><span class="inum">'+num+'</span><div class="grow"><div class="p">'+s.q.p+'</div>'+(j<k?'<div class="r">'+s.q.r+'</div>':'<button class="btn gold sm" style="margin-top:8px" data-a="au" data-h="passo" data-v="1">Mostrar</button>')+'</div></div>'; });
  if(k>=todos.length&&t.fim) h+='<div class="tip" style="margin-top:12px">'+t.fim+'</div>';
  h+='<div class="row wrap" style="margin-top:12px">'+(k?'<button class="btn sm ghost" data-a="au" data-h="passo" data-v="-1">Esconder o último</button>':'')+(k<todos.length-1?'<button class="btn sm ghost" data-a="au" data-h="passo" data-v="99">Mostrar tudo</button>':'')+(k?'<button class="btn sm ghost" data-a="au" data-h="passo" data-v="-99">Recomeçar</button>':'')+'</div>';
  return h+'</div></div>'; };
AUH.passo=function(el,x,t){ var tot=t.partes.reduce(function(s,p){return s+p.passos.length;},0); x.k=Math.max(0,Math.min(tot,(x.k||0)+ +el.dataset.v)); };

/* laboratório: mover A e B e conferir distância e ponto médio */
function auRaiz(v){ var r=Math.sqrt(v); if(r%1===0) return '√'+n(v)+' = <b>'+r+'</b>'; var f=1; for(var k=2;k*k<=v;k++) if(v%(k*k)===0) f=k; return (f>1?'√'+n(v)+' = '+f+'√'+(v/(f*f)):'√'+n(v))+' ≈ <b>'+n(r,1)+'</b>'; }
AUT.lab=function(t,x){ var A_=x.a||(x.a=[-2,-3]), B_=x.b||(x.b=[4,5]), w=x.w||'b', dx=Math.abs(B_[0]-A_[0]), dy=Math.abs(B_[1]-A_[1]), M=[(A_[0]+B_[0])/2,(A_[1]+B_[1])/2], S=[{a:A_,b:B_,c:G9_AZ,w:3.5}];
  if(x.ver){ if(dx&&dy) S=[{a:A_,b:[B_[0],A_[1]],c:G9_LA,t:dx,dy:A_[1]<B_[1]?14:-13},{a:[B_[0],A_[1]],b:B_,c:G9_VD,t:dy,dx:B_[0]>A_[0]?13:-13}].concat(S); }
  return '<div class="au-duo"><div class="card au-fig">'+auPlano({lim:[-6,6,-6,6],h:'lab',S:S,P:[{p:A_,t:'A',dx:A_[0]<=B_[0]?-12:12},{p:B_,t:'B',dx:B_[0]>=A_[0]?12:-12}].concat(x.ver?[{p:M,c:G9_VD,r:5.5,t:'M',dx:0}]:[])})+'</div><div class="card"><b>Qual ponto você quer mover?</b><div class="row" style="margin-top:8px"><button class="btn sm '+(w==='a'?'primary':'ghost')+'" style="flex:1" data-a="au" data-h="labQ" data-v="a">A'+g9P(A_)+'</button><button class="btn sm '+(w==='b'?'primary':'ghost')+'" style="flex:1" data-a="au" data-h="labQ" data-v="b">B'+g9P(B_)+'</button></div><p class="small muted">Depois toque no plano para colocar o ponto no lugar novo.</p><button class="btn gold block" data-a="au" data-h="labS">Sortear outros pontos</button>'+
    '<div class="au-res"><div><span>Distância</span>'+(x.ver?'<div>'+raiz(dx+sup(2)+' + '+dy+sup(2))+' = '+auRaiz(dx*dx+dy*dy)+'</div>':'<b>?</b>')+'</div><div><span>Ponto médio</span>'+(x.ver?'<div><b>'+g9P(M)+'</b></div>':'<b>?</b>')+'</div></div><button class="btn '+(x.ver?'ghost':'primary')+' block" data-a="au" data-h="labV">'+(x.ver?'Esconder resposta':'Mostrar resposta')+'</button></div></div>'; };
AUH.lab=function(el,x,t,e){ var p=auPonto(el,e), w=x.w||'b', o=x[w==='a'?'b':'a']; if(p[0]===o[0]&&p[1]===o[1]) return false; x[w]=p; x.ver=0; };
AUH.labQ=function(el,x){ x.w=el.dataset.v; };
AUH.labV=function(el,x){ x.ver=x.ver?0:1; };
AUH.labS=function(el,x){ var T=[[3,4],[4,3],[6,8],[8,6],[6,6],[4,2],[2,4],[8,0],[0,6],[4,4]], r=R(Date.now()%1e9), d, a, b, g=0; do{ d=r.p(T); a=[r.i(-5,5),r.i(-5,5)]; b=[a[0]+d[0]*r.s(),a[1]+d[1]*r.s()]; }while((Math.abs(b[0])>5||Math.abs(b[1])>5||(x.b&&b[0]===x.b[0]&&b[1]===x.b[1]))&&++g<400); if(g<400){ x.a=a; x.b=b; } x.ver=0; };

/* perímetro (cerca) e área (grama) */
AUT.terreno=function(t,x){ var b=x.l||8, h_=x.h||5, m=x.m||'cerca', u=Math.min(30,300/b,170/h_), W=b*u, H=h_*u, ox=30, oy=22, s='', i, j;
  if(m==='grama') for(i=0;i<b;i++) for(j=0;j<h_;j++) s+='<rect x="'+(ox+i*u+1)+'" y="'+(oy+j*u+1)+'" width="'+(u-2)+'" height="'+(u-2)+'" rx="3" fill="#7CB342" fill-opacity="'+((i+j)%2?.75:.95)+'"/>';
  else { s+='<rect x="'+ox+'" y="'+oy+'" width="'+W+'" height="'+H+'" fill="#F3E9D2"/>'; for(i=0;i<=b;i++) [0,H].forEach(function(y){ s+='<rect x="'+(ox+i*u-2.5)+'" y="'+(oy+y-8)+'" width="5" height="16" rx="1.5" fill="#8D5A2B"/>'; }); for(j=1;j<h_;j++) [0,W].forEach(function(z){ s+='<rect x="'+(ox+z-2.5)+'" y="'+(oy+j*u-8)+'" width="5" height="16" rx="1.5" fill="#8D5A2B"/>'; }); s+='<rect x="'+ox+'" y="'+oy+'" width="'+W+'" height="'+H+'" fill="none" stroke="#8D5A2B" stroke-width="3"/>'; }
  s+=g9T(ox+W/2,oy+H+26,b+' m',{s:15})+g9T(ox+W+12,oy+H/2+5,h_+' m',{s:15,a:'start'});
  var st=function(k,v,a,z){ return '<div class="au-step"><span>'+a+'</span><button class="btn sm ghost" data-a="au" data-h="terr" data-k="'+k+'" data-v="-1"'+(v<=2?' disabled':'')+' aria-label="Diminuir">−</button><b>'+v+' m</b><button class="btn sm ghost" data-a="au" data-h="terr" data-k="'+k+'" data-v="1"'+(v>=z?' disabled':'')+' aria-label="Aumentar">+</button></div>'; };
  return '<div class="au-duo"><div class="card au-fig"><svg viewBox="0 0 '+(W+ox+58)+' '+(H+oy+36)+'" role="img" aria-label="Terreno de '+b+' por '+h_+' metros"><g font-weight="700" fill="currentColor">'+s+'</g></svg></div><div class="card"><div class="seg" style="display:flex"><button style="flex:1" class="'+(m==='cerca'?'on':'')+'" data-a="au" data-h="terrM" data-v="cerca">Cerca</button><button style="flex:1" class="'+(m==='grama'?'on':'')+'" data-a="au" data-h="terrM" data-v="grama">Grama</button></div>'+
    (m==='cerca'?'<p style="margin-bottom:6px">Quanta cerca para dar a volta no terreno? É o <b>perímetro</b>, a soma de todos os lados.</p><div class="au-conta">'+[b,h_,b,h_].join(' + ')+' = <b>'+(2*b+2*h_)+' m</b></div>':'<p style="margin-bottom:6px">Quanta grama para cobrir o terreno? É a <b>área</b>, a quantidade de quadradinhos de 1 m².</p><div class="au-conta">'+b+' × '+h_+' = <b>'+(b*h_)+' m²</b></div>')+st('l',b,'Comprimento',10)+st('h',h_,'Largura',6)+'</div></div>'; };
AUH.terr=function(el,x){ var k=el.dataset.k, d=k==='l'?8:5, mx=k==='l'?10:6; x[k]=Math.max(2,Math.min(mx,(x[k]||d)+ +el.dataset.v)); };
AUH.terrM=function(el,x){ x.m=el.dataset.v; };

/* cartões que viram */
function auCartoes(L,x,cls){ x.v=x.v||{}; return '<div class="au-cards '+(cls||'')+'">'+L.map(function(c,k){ return '<button class="au-card'+(x.v[k]?' on':'')+'" data-a="au" data-h="vira" data-v="'+k+'">'+c.fr+'<span class="r">'+(x.v[k]?c.vs:'toque para ver')+'</span></button>'; }).join('')+'</div>'; }
AUT.cartoes=function(t,x){ return '<p class="muted" style="margin-top:-4px">'+t.sub+'</p>'+auCartoes(t.itens.map(function(i){return {fr:i[1]+'<b>'+i[0]+'</b>',vs:'<b class="fm">'+i[2]+'</b>'};}),x)+auVira(t.itens.length,x); };
function auVira(k,x){ var ab=Object.keys(x.v||{}).filter(function(i){return x.v[i];}).length; return '<div class="row wrap" style="margin-top:12px"><button class="btn sm ghost" data-a="au" data-h="viraT" data-v="1" data-n="'+k+'"'+(ab===k?' disabled':'')+'>Mostrar todas</button><button class="btn sm ghost" data-a="au" data-h="viraT" data-v="0" data-n="'+k+'"'+(ab?'':' disabled')+'>Esconder todas</button></div>'; }
AUH.vira=function(el,x){ x.v[el.dataset.v]=x.v[el.dataset.v]?0:1; };
AUH.viraT=function(el,x){ x.v={}; if(+el.dataset.v) for(var k=0;k< +el.dataset.n;k++) x.v[k]=1; };

/* comprimento, área, volume e conversões */
AUT.unidades=function(t,x){ var g=function(b,c,d){return '<div class="au-un"><svg viewBox="0 0 70 62" aria-hidden="true">'+b+'</svg><b>'+c+'</b><span class="small muted">'+d+'</span></div>';};
  return '<div class="card"><div class="au-uns">'+g(g9L([10,44],[60,44],{c:G9_AZ,w:4})+g9L([10,37],[10,51],{c:G9_AZ})+g9L([60,37],[60,51],{c:G9_AZ}),'cm','comprimento')+g(g9Pol([[14,10],[56,10],[56,52],[14,52]],{c:G9_AZ,fo:.2}),'cm²','área')+g(g9CaixaC(32,32,32,'','','',10,56),'cm³','volume')+'</div></div>'+
   '<div class="card" style="margin-top:12px"><b>Cada degrau vale 1.000</b><div class="au-esc"><div><b>1 m³</b><span>1.000 L</span></div><i>× 1.000<br>→</i><div><b>1 dm³</b><span>1 L</span></div><i>× 1.000<br>→</i><div><b>1 cm³</b><span>1 mL</span></div></div><p class="small muted" style="margin:10px 0 0">Para a direita, multiplique o número por 1.000. Para a esquerda, divida por 1.000.</p></div>'+
   '<h2>Conversão relâmpago</h2>'+auCartoes(t.itens.map(function(i){return {fr:'<b>'+i[0]+'</b>',vs:'<b class="fm">'+i[1]+'</b><small>'+i[2]+'</small>'};}),x,'txt')+auVira(t.itens.length,x); };

/* bloco de cubinhos em perspectiva: c × l × h, com "alt" camadas já colocadas */
function auIso(c,l,h,o){ o=o||{}; var ax=.87, ay=.5, u=Math.min((o.w||280)/((c+l)*ax),(o.hh||220)/((c+l)*ay+h)), mg=o.r&&o.r[2]?46:26, ox=mg+l*ax*u, oy=8+h*u, z=o.alt===undefined?h:o.alt, s='', k;
  var p=function(x,y,w){return [ox+(x-y)*ax*u,oy+(x+y)*ay*u-w*u];}, ln=function(a,b,w,cor){return g9L(a,b,{c:cor||'#fff',w:w||1});};
  if(z<h){ [[[0,l,z],[0,l,h]],[[c,l,z],[c,l,h]],[[c,0,z],[c,0,h]],[[0,l,h],[c,l,h]],[[c,l,h],[c,0,h]],[[c,0,h],[0,0,h]],[[0,0,h],[0,l,h]]].forEach(function(e){ s+=g9L(p.apply(0,e[0]),p.apply(0,e[1]),{c:G9_CZ,d:1,w:1.4,op:.6}); }); }
  if(z>0){ s+=g9Pol([p(0,0,z),p(c,0,z),p(c,l,z),p(0,l,z)],{f:'#8FDBFB',fo:1})+g9Pol([p(0,l,0),p(c,l,0),p(c,l,z),p(0,l,z)],{f:'#1CB0F6',fo:1})+g9Pol([p(c,l,0),p(c,0,0),p(c,0,z),p(c,l,z)],{f:'#1286C0',fo:1});
    for(k=0;k<=c;k++) s+=ln(p(k,0,z),p(k,l,z))+ln(p(k,l,0),p(k,l,z)); for(k=0;k<=l;k++) s+=ln(p(0,k,z),p(c,k,z))+ln(p(c,k,0),p(c,k,z)); for(k=0;k<=z;k++) s+=ln(p(0,l,k),p(c,l,k))+ln(p(c,l,k),p(c,0,k)); }
  else s+=g9Pol([p(0,0,0),p(c,0,0),p(c,l,0),p(0,l,0)],{c:G9_CZ,fo:.08,w:1.4});
  var m1=p(c/2,l,0), m2=p(c,l/2,0), m3=p(0,l,h/2); if(o.r) s+=g9T(m1[0]-12,m1[1]+18,o.r[0],{s:14})+g9T(m2[0]+12,m2[1]+18,o.r[1],{s:14})+g9T(m3[0]-6,m3[1]+4,o.r[2],{s:14,a:'end'});
  var W=(c+l)*ax*u+2*mg, H=(c+l)*ay*u+h*u+34; return '<svg viewBox="0 0 '+Math.round(W)+' '+Math.round(H)+'" style="width:'+Math.round(W)+'px" role="img" aria-label="Bloco de '+c+' por '+l+' por '+h+' cubinhos"><g font-weight="700" fill="currentColor">'+s+'</g></svg>'; }
AUT.cubo=function(t,x){ var a=x.n||5, v=a*a*a; var g;
  if(x.dob) g='<div class="au-par">'+auIso(a,a,a,{w:88,hh:104})+auIso(2*a,2*a,2*a,{w:176,hh:208})+'</div>'; else g=auIso(a,a,a,{w:230,hh:230,r:[a+' cm','','']});
  return '<div class="au-duo"><div class="card au-fig">'+g+'</div><div class="card">'+(x.dob?'<b style="font-size:18px">A aresta dobrou. E o volume?</b><div class="au-res"><div><span>Aresta '+a+' cm</span><div>'+a+sup(3)+' = <b>'+n(v)+' cm³</b></div></div><div><span>Aresta '+2*a+' cm</span><div>'+2*a+sup(3)+' = <b>'+auF(8*v)+' cm³</b></div></div></div><div class="tip">O volume ficou <b>8 vezes</b> maior, porque dobrou no comprimento, na largura e na altura: 2 × 2 × 2 = 8.</div><button class="btn ghost block" style="margin-top:12px" data-a="au" data-h="cuboD">Voltar para um cubo só</button>':
    '<div class="au-step"><span>Aresta</span><button class="btn sm ghost" data-a="au" data-h="cubo" data-v="-1"'+(a<=1?' disabled':'')+' aria-label="Diminuir">−</button><b>'+a+' cm</b><button class="btn sm ghost" data-a="au" data-h="cubo" data-v="1"'+(a>=6?' disabled':'')+' aria-label="Aumentar">+</button></div><div class="au-conta">V = a'+sup(3)+' = '+a+' × '+a+' × '+a+' = <b>'+n(v)+' cm³</b></div><p>E se a aresta dobrar para '+2*a+' cm? Dê um palpite: o volume fica quantas vezes maior?</p><button class="btn gold block" data-a="au" data-h="cuboD">Dobrar a aresta</button>')+'</div></div>'; };
AUH.cubo=function(el,x){ x.n=Math.max(1,Math.min(6,(x.n||5)+ +el.dataset.v)); };
AUH.cuboD=function(el,x){ x.dob=x.dob?0:1; };
AUT.camadas=function(t,x){ var z=x.z===undefined?1:x.z, b=t.c*t.l, fim=z>=t.h; return '<div class="au-duo"><div class="card au-fig">'+auIso(t.c,t.l,t.h,{alt:z,w:260,hh:220,r:[t.c+' cm',t.l+' cm',t.h+' cm']})+'</div><div class="card"><p style="margin-top:0">Cada cubinho tem 1 cm³. Uma camada tem '+t.c+' × '+t.l+' = <b>'+b+' cubinhos</b>.</p><div class="au-conta">'+auPl(z,'camada','camadas')+': '+(z>1?b+' × '+z+' = ':'')+'<b>'+n(b*z)+' cm³</b></div>'+(fim?'<div class="tip">V = c · l · h = '+t.c+' · '+t.l+' · '+t.h+' = <b>'+n(b*t.h)+' cm³</b>. É a área da base vezes a altura.</div><button class="btn ghost block" style="margin-top:12px" data-a="au" data-h="camadaR">Tirar as camadas</button>':'<button class="btn gold block" style="margin-top:12px" data-a="au" data-h="camada">Colocar mais uma camada</button>')+'</div></div>'; };
AUH.camada=function(el,x,t){ x.z=Math.min(t.h,(x.z===undefined?1:x.z)+1); };
AUH.camadaR=function(el,x){ x.z=1; };

/* três cones enchem o cilindro */
var AU_NIV=136/3; // altura de um terço do cilindro no desenho
AUT.cones=function(t,x){ var z=x.z||0, de=x.de===undefined?z:x.de;
  var cone='<path d="M12 22 L72 158 L132 22z" fill="'+(z<3?'#1CB0F6':'#fff')+'" fill-opacity="'+(z<3?.75:1)+'"/><ellipse cx="72" cy="22" rx="60" ry="14" fill="'+(z<3?'#8FDBFB':'#fff')+'" stroke="'+G9_AZ+'" stroke-width="2.4"/>'+g9L([12,22],[72,158],{c:G9_AZ,w:2.4})+g9L([132,22],[72,158],{c:G9_AZ,w:2.4});
  var cil='<clipPath id="auCl"><path d="M178 22 V158 A60 14 0 0 0 298 158 V22z"/></clipPath><g clip-path="url(#auCl)"><g id="auAgua" style="transform:translateY('+(-AU_NIV*de)+'px)">'+(z||de?'<rect x="176" y="158" width="124" height="170" fill="#1CB0F6" fill-opacity=".75"/><ellipse cx="238" cy="158" rx="60" ry="14" fill="#8FDBFB"/>':'')+'</g></g>'+(z===3?'':'<path d="M178 '+(158-AU_NIV)+' h120 M178 '+(158-2*AU_NIV)+' h120" fill="none" stroke="'+G9_CZ+'" stroke-dasharray="4 5" stroke-opacity=".5"/>')+g9Elipse(238,158,60,14)+g9Elipse(238,22,60,14,1)+g9L([178,22],[178,158],{c:G9_AZ,w:2.4})+g9L([298,22],[298,158],{c:G9_AZ,w:2.4});
  var des='<svg viewBox="0 0 310 200" role="img" aria-label="Cone cheio de água ao lado de um cilindro com '+z+' de 3 partes cheias">'+cone+cil+'<g font-weight="800" font-size="14" fill="currentColor"><text x="72" y="195" text-anchor="middle">Cone</text><text x="238" y="195" text-anchor="middle">Cilindro</text></g></svg>';
  return '<div class="au-duo"><div class="card"><div class="au-cones">'+des+'</div></div><div class="card"><p style="margin-top:0">Os dois têm o <b>mesmo raio</b> e a <b>mesma altura</b>.</p>'+
    (x.pal?'<p class="small muted">Palpite: '+auPl(x.pal,'cone','cones')+'.</p><div class="au-conta">'+(z===0?'Cilindro vazio':z===3?'Encheu com <b>3 cones</b>':auPl(z,'cone','cones')+': '+F(z,3)+' do cilindro')+'</div>'+(z<3?'<button class="btn gold block" data-a="au" data-h="despeja">Despejar '+(z?'mais um cone':'um cone')+'</button>':'<div class="'+(x.pal===3?'okmsg':'tip')+'" style="font-weight:600">'+(x.pal===3?'Acertou o palpite! ':'')+'O cone é um terço do cilindro. Por isso a fórmula dele é a do cilindro dividida por 3.</div><button class="btn ghost block" style="margin-top:12px" data-a="au" data-h="despejaR">Fazer de novo</button>'):
    '<b>Quantos cones cheios são necessários para encher o cilindro?</b><div class="row" style="margin-top:10px">'+[2,3,4].map(function(v){return '<button class="btn ghost" style="flex:1" data-a="au" data-h="palpite" data-v="'+v+'">'+v+'</button>';}).join('')+'</div>')+'</div></div>'; };
AU_POS.cones=function(t,x){ var z=x.z||0; if(x.de===undefined||x.de===z) return; var g=document.getElementById('auAgua'); if(!g) return; requestAnimationFrame(function(){ requestAnimationFrame(function(){ g.style.transition='transform .9s ease-in-out'; g.style.transform='translateY('+(-AU_NIV*z)+'px)'; }); }); x.de=z; auSalva(); };
AUH.palpite=function(el,x){ x.pal=+el.dataset.v; };
AUH.despeja=function(el,x){ x.de=x.z||0; x.z=Math.min(3,x.de+1); };
AUH.despejaR=function(el,x){ x.z=0; x.de=0; x.pal=0; };

/* reconhecer o sólido e escolher a fórmula */
AUT.qual=function(t,x){ x.r=x.r||[]; var k=x.k||0; if(k>=t.qs.length){ var ac=x.r.filter(function(v,j){return v===t.qs[j].a;}).length; return '<div class="card" style="text-align:center"><div class="au-nota">'+ac+' <small>de '+t.qs.length+'</small></div><b>'+(ac===t.qs.length?'Reconheceu todos os sólidos!':'Vale rever os que faltaram')+'</b></div><div class="stack" style="margin-top:12px">'+t.qs.map(function(q,j){var ok=x.r[j]===q.a;return '<div class="item"><span class="badge '+(ok?'ok':'bad')+'">'+(ok?'✓':'✗')+'</span><div class="grow"><b>'+q.q+'</b><span class="small muted">'+q.d+'</span></div></div>';}).join('')+'</div><button class="btn ghost block" style="margin-top:12px" data-a="au" data-h="qualR">Fazer de novo</button>'; }
  var q=t.qs[k], m=x.r[k]; return '<div class="card"><span class="qnum">SITUAÇÃO '+(k+1)+' DE '+t.qs.length+'</span><div class="progress"><i style="width:'+(100*(k+1)/t.qs.length)+'%"></i></div><div class="qtext">'+q.q+'</div><div class="au-ops">'+t.ops.map(function(o){ return '<button class="btn '+(m?(o[0]===q.a?'on-ok':o[0]===m?'on-bad':'ghost'):'ghost')+' opt" data-a="au" data-h="qual" data-v="'+o[0]+'"'+(m?' disabled':'')+'><span>'+o[1]+'</span></button>'; }).join('')+'</div>'+(m?'<div class="'+(m===q.a?'okmsg':'err')+'">'+(m===q.a?'Isso! ':'Não é essa. ')+q.d+'</div><button class="btn primary block" style="margin-top:12px" data-a="au" data-h="qualP">'+(k===t.qs.length-1?'Ver resultado':'Próxima situação')+'</button>':'')+'</div>'; };
AUH.qual=function(el,x){ x.r[x.k||0]=el.dataset.v; };
AUH.qualP=function(el,x){ x.k=(x.k||0)+1; };
AUH.qualR=function(el,x){ x.k=0; x.r=[]; };

/* exercícios do bloco, com os do livro no fim */
AUT.exs=function(t,x){ var nv=auNivel(), guarda=nv&&nv.rota==='base'&&!x.des, L=t.exs.filter(function(e){return !guarda||e.n<3;}), nd=t.exs.length-L.length, k=Math.min(x.k||0,L.length-1), e=L[k], N=['','Essencial','Treino','Desafio'];
  var feitas=L.filter(function(q){var r=AU.s.r[q.id];return r&&(r.ok||r.vis);}).length, h='<div class="card"><div class="row" style="justify-content:space-between"><span class="qnum">QUESTÃO '+(k+1)+' DE '+L.length+'</span><span class="badge '+(e.n===1?'':'gray')+'">'+N[e.n]+'</span></div><div class="progress"><i style="width:'+(100*feitas/L.length)+'%"></i></div>'+auEx(e)+
    '<div class="qnav"><button class="btn ghost" data-a="au" data-h="exk" data-v="'+(k-1)+'"'+(k?'':' disabled')+'>'+(k?'← Questão '+k:'← Anterior')+'</button><button class="btn '+((AU.s.r[e.id]||{}).ok||(AU.s.r[e.id]||{}).vis?'gold':'ghost')+'" data-a="au" data-h="exk" data-v="'+(k+1)+'"'+(k<L.length-1?'':' disabled')+'>'+(k<L.length-1?'Questão '+(k+2)+' →':'Última')+'</button></div><div class="dots">'+L.map(function(q,j){var r=AU.s.r[q.id]||{};return '<button class="'+(j===k?'cur ':'')+(r.f1===true?'ok':r.f1===false?'bad':'')+'" data-a="au" data-h="exk" data-v="'+j+'" aria-label="Questão '+(j+1)+'">'+(j+1)+'</button>';}).join('')+'</div></div>';
  if(nd) h+='<button class="btn sm ghost" style="margin-top:10px" data-a="au" data-h="desaf">Incluir '+auPl(nd,'questão','questões')+' de Desafio</button>';
  if(t.livro) h+='<div class="card" style="margin-top:12px"><b>Do livro, '+AU.T[AU.i].b.pag+'</b><p class="small muted" style="margin:2px 0 8px">Toque nos que '+(isProf()?'vocês já fizeram':'você já fez')+'.</p><div class="dots" style="margin:0">'+t.livro.map(function(q){var c=AU.T[AU.i].b.id+'-'+q;return '<button class="'+(AU.s.livro[c]?'ok':'')+'" aria-pressed="'+!!AU.s.livro[c]+'" data-a="au" data-h="livro" data-v="'+c+'" aria-label="Exercício '+q+' do livro">'+q+'</button>';}).join('')+'</div></div>';
  var tp=[]; t.exs.forEach(function(q){ if(tp.indexOf(q.tp)<0) tp.push(q.tp); });
  return h+'<details class="au-prof"><summary>Mais questões destes assuntos no app</summary><div class="stack" style="margin-top:8px">'+tp.map(function(i){return '<a class="item" style="text-decoration:none" href="#/assunto/'+i+'/ex"><b class="grow">'+TBY[i].nome+'</b></a>';}).join('')+'</div></details>'; };
AUH.exk=function(el,x){ x.k=Math.max(0,+el.dataset.v); };
AUH.desaf=function(el,x){ x.des=1; };
AUH.livro=function(el){ var c=el.dataset.v; AU.s.livro[c]=AU.s.livro[c]?0:1; };

/* vídeo do YouTube (Não listado) tocando dentro da aula */
AUT.video=function(t){ return '<div class="card au-video"><div class="vid-box"><iframe src="'+esc(vidEmbed('https://youtu.be/'+t.yt))+'&playsinline=1" title="'+esc(t.t)+'" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div><p class="small muted" style="margin:10px 0 0">Não abriu? <a href="https://youtu.be/'+t.yt+'" target="_blank" rel="noopener">Abrir no YouTube</a></p></div>'; };

AUT.pausa=function(t){ var s=AU.s, r=AU.T[AU.i].b.min*60000-auMsBloco(AU.T[AU.i].b.id), v=new Date(Date.now()+Math.max(0,r)); return '<div class="card" style="text-align:center;padding:34px 16px"><div class="au-grande" id="auGrande">'+auMS(Math.max(0,r))+'</div><p class="muted" style="margin:6px 0 0">'+(s.t0?'Voltamos às '+String(v.getHours()).padStart(2,'0')+':'+String(v.getMinutes()).padStart(2,'0')+'.':'Ligue o relógio para contar os '+t.min+' minutos.')+'</p></div><p class="muted" style="text-align:center">Metade da aula já foi. Na volta: volume de cubos, blocos e prismas.</p>'; };

/* minissimulado: sem fórmulas, sem dica, correção no fim */
AUT.simulado=function(t,x){
  if(!x.ini) return '<div class="card" style="text-align:center"><div class="au-nota">'+t.qs.length+' <small>questões</small></div><p style="margin:6px 0 14px">Vale 10 pontos. Você tem '+t.tempo+' minutos, sem fórmulas, sem calculadora e sem ajuda. Use o caderno para as contas.</p><button class="btn primary block" data-a="au" data-h="simI">Começar o minissimulado</button></div>';
  if(!x.fim) return '<div class="stack">'+t.qs.map(function(e,k){ return '<div class="card"><div class="row" style="justify-content:space-between"><span class="qnum">QUESTÃO '+(k+1)+'</span><span class="small muted">2 pontos</span></div><div class="qtext" style="font-size:18px;margin-top:6px">'+e.q+'</div>'+auCampos(e)+'</div>'; }).join('')+'</div><button class="btn primary block" style="margin-top:14px" data-a="au" data-h="simF">Entregar</button>';
  var nt=auSimNota(); return '<div class="card" style="text-align:center"><div class="muted small" style="font-weight:800">NOTA</div><div class="au-nota" style="color:'+pctColor(nt*10)+'">'+auNum1(nt)+'</div><b>'+auFaixa(nt)+'</b></div><h2>Correção</h2><div class="stack">'+t.qs.map(function(e,k){ var p=auSimPts(x,e); return '<div class="card"><div class="row" style="justify-content:space-between"><span class="qnum">QUESTÃO '+(k+1)+'</span><span class="badge '+(p===2?'ok':p?'':'bad')+'">'+(p===1?'1 ponto':auNum1(p)+' pontos')+'</span></div><div class="qtext" style="font-size:17px;margin-top:6px">'+e.q+'</div><div class="studans" style="white-space:normal"><b>Sua resposta:</b><br>'+auDada(e)+'</div><details'+(p<2?' open':'')+' class="au-res2"><summary>Ver a resolução</summary>'+auResol(e)+'</details>'+(isProf()?'<div class="au-pts"><span class="small muted">Pontos</span>'+[0,.5,1,1.5,2].map(function(v){return '<button class="'+(v===p?'on':'')+'" data-a="au" data-h="simP" data-k="'+e.id+'" data-v="'+v+'">'+auNum1(v)+'</button>';}).join('')+'</div>':'')+'</div>'; }).join('')+'</div><button class="btn ghost block" style="margin-top:12px" data-a="au" data-h="simR">Fazer o minissimulado de novo</button>'; };
AUH.simI=function(el,x){ x.ini=Date.now(); setTimeout(auTique,0); };
AUH.simF=function(el,x,t){ var br=t.qs.filter(function(e){return e.c.some(function(c,k){return auCampoOk(e.id,c,k).vazio;});}).length; if(br&&!confirmar('Ainda há '+auPl(br,'questão','questões')+' com resposta em branco. Entregar assim mesmo?')) return false; x.fim=Date.now(); x.pts={}; logEv('aula',AU.a.id+':nota',{titulo:AU.a.titulo,nota:auSimNota()},0); window.scrollTo(0,0); setTimeout(auTique,0); };
AUH.simP=function(el,x){ if(!isProf()) return false; x.pts=x.pts||{}; x.pts[el.dataset.k]=+el.dataset.v; };
AUH.simR=function(el,x,t){ if(!confirmar('Apagar as respostas do minissimulado e fazer de novo?')) return false; x.ini=null; x.fim=null; x.pts={}; t.qs.forEach(function(e){ Object.keys(AU.s.t).forEach(function(k){ if(k.indexOf(e.id+'.')===0) delete AU.s.t[k]; }); }); window.scrollTo(0,0); };

/* fechamento: placar e o que revisar em casa */
AUT.fim=function(){ var h=auPlacar()||'<p class="muted">O placar aparece aqui depois do quiz, dos exercícios e do minissimulado.</p>', nt=auSimNota(), rev=[], add=function(i){ if(i&&rev.indexOf(i)<0) rev.push(i); };
  if(nt!==null){ var q=auSimT(), x=AU.s.x[q.t.id]; h+='<div class="okmsg" style="background:#EEF2FD;color:var(--ink)">'+auFaixa(nt)+'.</div>'; q.t.qs.forEach(function(e){ if(auSimPts(x,e)<2){ add(e.tp); if(e.id==='s1'&&!auCampoOk(e.id,e.c[1],1).ok) add('c27-ponto-medio'); } }); }
  AU.a.blocos.forEach(function(b){ b.telas.forEach(function(t){ (t.exs||[]).forEach(function(e){ var r=AU.s.r[e.id]; if(r&&r.f1===false) add(e.tp); }); }); });
  var bl=AU.a.blocos.map(function(b){return {b:b,e:auBlocoEx(b)};}).filter(function(z){return z.e.n;});
  if(bl.length) h+='<h2>Exercícios por bloco</h2><div class="card">'+bl.map(function(z){var p=Math.round(100*z.e.ac/z.e.n);return '<div class="reprow"><div class="grow"><b>'+z.b.nome+'</b><div style="margin-top:6px">'+ruler(p)+'</div></div><b>'+z.e.ac+'/'+z.e.n+'</b></div>';}).join('')+'</div>';
  h+='<h2>Para revisar em casa</h2>'+(rev.length?'<p class="muted" style="margin-top:-4px">Assuntos que tiveram alguma questão errada hoje.</p><div class="stack">'+rev.map(function(i){return '<a class="item" style="text-decoration:none" href="#/assunto/'+i+'"><b class="grow">'+TBY[i].nome+'</b></a>';}).join('')+'</div>':'<p class="muted">'+(nt===null&&!bl.length?'Os assuntos com erro na aula aparecem aqui.':'Nenhum assunto com erro hoje. Uma lista mista já basta.')+'</p>');
  var fal=[]; AU.a.blocos.forEach(function(b){ b.telas.forEach(function(t){ var f=(t.livro||[]).filter(function(q){return !AU.s.livro[b.id+'-'+q];}); if(f.length) fal.push('<li><b>'+b.pag.replace(/^p/,'P')+':</b> '+f.join(', ')+'</li>'); }); });
  if(fal.length) h+='<div class="card" style="margin-top:12px"><b>Exercícios do livro que ficaram</b><ul style="margin:6px 0 0;padding-left:20px">'+fal.join('')+'</ul></div>';
  return h+(isProf()?'<a class="btn gold block" style="margin-top:14px" href="#/nova-lista">Mandar uma lista para casa</a>':''); };
