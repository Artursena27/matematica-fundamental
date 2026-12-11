/* ================= JOGOS (Português do 5º ano: Gêneros curtos) =================
   Rodadas curtas, mascote, estrelas e confete. Em Matemática os acertos contariam no progresso
   do assunto (chaves "j:..." em progress.acertos); em Português dão só XP. */
var JG_R = 5;
var MASCOTE = '🦉';
var JG_OK = ['Isso aí! 🎉','Mandou bem! 🌟','Uau, acertou! 🚀','Craque! 🏆','Perfeito! 💪','Arrasou! ✨'];
var JG_ERR = ['Quase! Vamos ver juntos 🦉','Opa! Bora entender 💡','Não foi dessa vez, mas você aprende! 🌱','Hmm, quase lá! Olha só 👇'];

/* ---------- utilidades ---------- */
function stripTxt(h){ return String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim(); }
// alternativas: certa + até 3 erradas sem repetir, embaralhadas
function mkEsc(r,o){
  var vistos={}, ops=[o.certa]; vistos[stripTxt(o.certa)]=1;
  (o.erradas||[]).forEach(function(e){ var t=stripTxt(e); if(ops.length<(o.max||4)&&!vistos[t]&&t!==''){ vistos[t]=1; ops.push(e); } });
  ops=r.sh(ops); return {visual:o.visual||'',perg:o.perg,opts:ops,certa:ops.indexOf(o.certa),certaTxt:o.certa,exp:o.exp||[],cols:o.cols};
}
function emojiRep(e,q){ var s=''; for(var i=0;i<q;i++) s+=e; return s; }

/* ================= CONTEÚDO — PORTUGUÊS ================= */
var PT_GENEROS=[
 ['Vovó, fui jogar bola na casa do Lucas. Volto antes do jantar. Beijo, Bia.','Bilhete'],
 ['Lucas, deixei o lanche na geladeira. Esquente por 1 minuto. Tia Rosa.','Bilhete'],
 ['Davi, a reunião de pais mudou para quinta, às 18h. Avise sua mãe! Prof.ª Carla.','Bilhete'],
 ['Uma tartaruga desafiou uma lebre para uma corrida. A lebre, convencida, parou para dormir no caminho, e a tartaruga venceu. Moral: devagar e sempre se chega longe.','Fábula'],
 ['Um corvo com sede achou um jarro com pouca água. Jogou pedrinhas dentro até a água subir e conseguiu beber. Moral: quem pensa encontra uma saída.','Fábula'],
 ['Um leão poupou um ratinho. Dias depois, o ratinho roeu a rede que prendia o leão e o salvou. Moral: os pequenos também podem ajudar os grandes.','Fábula'],
 ['Recife, 12 de março — A prefeitura abriu ontem uma nova biblioteca no bairro da Várzea. O espaço tem 3 mil livros e funciona de segunda a sábado.','Notícia'],
 ['Olinda, terça-feira — Uma chuva forte alagou ruas do centro nesta manhã. Duas escolas cancelaram as aulas, segundo a Defesa Civil.','Notícia'],
 ['São Paulo, domingo — Mais de 5 mil crianças participaram de uma corrida de rua no parque do Ibirapuera, informou a organização.','Notícia'],
 ['Ana tinha 24 figurinhas e ganhou mais 15 da prima. Quantas figurinhas Ana tem agora?','Problema matemático'],
 ['Uma caixa tem 6 fileiras com 8 ovos em cada uma. Quantos ovos há na caixa?','Problema matemático'],
 ['Rui comprou um caderno de R$ 12,00 e pagou com R$ 20,00. Quanto recebeu de troco?','Problema matemático']];
var PT_PISTA={'Bilhete':'Tem um recado curto para alguém e o nome de quem escreveu','Fábula':'Os bichos agem como gente e tem uma moral no final','Notícia':'Conta um fato real, com lugar e data','Problema matemático':'Tem números e uma pergunta para fazer uma conta'};
/* ================= GERADORES — PORTUGUÊS ================= */
var GENEROS=['Bilhete','Fábula','Notícia','Problema matemático'];
function genGenero(r,k){ var g=PT_GENEROS[r.i(0,PT_GENEROS.length-1)];
  return mkEsc(r,{visual:'<div class="jg-texto"><p>'+esc(g[0])+'</p></div>',perg:'Que tipo de texto é este? 📚',certa:g[1],erradas:GENEROS,cols:2,exp:['Pista: '+PT_PISTA[g[1]]+'.','É '+(g[1]==='Notícia'||g[1]==='Fábula'?'uma ':'um ')+g[1].toLowerCase()+'.']}); }
function genPista(r,k){ var g=PT_GENEROS[r.i(0,PT_GENEROS.length-1)];
  return mkEsc(r,{visual:'<div class="jg-texto"><p>'+esc(g[0])+'</p></div>',perg:'Este texto é '+(g[1]==='Notícia'||g[1]==='Fábula'?'uma <b>':'um <b>')+g[1].toLowerCase()+'</b>. Qual é a <b>pista</b>? 🔍',certa:PT_PISTA[g[1]],erradas:GENEROS.map(function(x){return PT_PISTA[x];}),exp:['Cada tipo de texto tem um jeitinho próprio.','Pista do(a) '+g[1].toLowerCase()+': '+PT_PISTA[g[1]].toLowerCase()+'.']}); }
/* ================= CATÁLOGO DE JOGOS ================= */
function J(id,nome,emoji,motor,gen,desc){ return {id:id,nome:nome,emoji:emoji,motor:motor,gen:gen,desc:desc}; }
var JOGOS={
 'pt4-2':[J('genero','Que texto é esse?','📚','escolha',genGenero,'Bilhete, notícia, fábula ou problema?'),J('pista','Caça-pistas','🔍','escolha',genPista,'Qual é o jeitinho de cada texto?')]
};
function temJogos(id){ return !!JOGOS[id]; }

/* ================= MOTORES ================= */
var MOTOR={};
function jgBtn(a,v,txt,cls,extra){ return '<button class="btn '+(cls||'ghost')+'" data-a="'+a+'"'+(v!=null?' data-v="'+v+'"':'')+(extra||'')+'>'+txt+'</button>'; }
MOTOR.escolha={ ini:function(){ return {}; },
  render:function(jg){ var R_=jg.ronda, fb=jg.fb; return (R_.visual?'<div class="jg-vis">'+R_.visual+'</div>':'')+'<div class="jg-opts'+(R_.cols===2?' c2':'')+'">'+R_.opts.map(function(o,i){ var cls=''; if(fb){ if(i===R_.certa) cls=' certo'; else if(i===jg.cur.pick) cls=' errado'; } return '<button class="jg-opt'+cls+'" data-a="jgEscolhe" data-v="'+i+'"'+(fb?' disabled':'')+'>'+o+'</button>'; }).join('')+'</div>'; } };
/* ================= TELA DO JOGO ================= */
function jgEstrelas(jg){ var h=''; for(var i=0;i<JG_R;i++) h+='<span>'+(i<jg.res.length?(jg.res[i]?'⭐':'☁️'):'⚪')+'</span>'; return '<div class="jg-estrelas" aria-label="'+jg.res.filter(Boolean).length+' estrelas">'+h+'</div>'; }
function jgMelhor(gid){ try{ return +localStorage.getItem('jgbest-'+gid)||0; }catch(e){ return 0; } }
function jgListaHTML(tid){ var L=JOGOS[tid]||[]; if(!L.length) return '';
  return '<div class="jg-masc"><span class="jg-coruja">'+MASCOTE+'</span><div class="jg-balao">Oi'+(ST.me&&!isProf()?', '+esc(primeiroNome(ST.me.nome)):'')+'! Escolha um jogo para brincar 👇</div></div><div class="stack">'+L.map(function(g){ var b=jgMelhor(g.id); return '<button class="jg-card" data-a="jgAbrir" data-t="'+tid+'" data-g="'+g.id+'"><span class="jg-card-emoji">'+g.emoji+'</span><span class="grow"><b>'+g.nome+'</b><span class="small muted" style="display:block">'+g.desc+'</span>'+(b?'<span class="small">Recorde: '+emojiRep('⭐',b)+'</span>':'')+'</span><span class="jg-play">▶</span></button>'; }).join('')+'</div>'; }
function jgTela(tid){ var jg=ST.jg; if(!jg||jg.tid!==tid) return jgListaHTML(tid);
  var h='<div class="jg"><div class="jg-topo"><button class="btn sm ghost" data-a="jgSair" aria-label="Sair do jogo">✕</button><b class="grow">'+jg.g.emoji+' '+jg.g.nome+'</b>'+jgEstrelas(jg)+'</div>';
  if(jg.fim){ var e=jg.res.filter(Boolean).length; return h+'<div class="jg-fim"><div class="jg-trofeu">'+(e===JG_R?'🏆':e>=3?'🥇':'💪')+'</div><h2>'+(e===JG_R?'Perfeito! Você é craque!':e>=3?'Muito bem!':'Bora treinar mais um pouco!')+'</h2><div class="jg-fim-est">'+emojiRep('⭐',e)+emojiRep('☁️',JG_R-e)+'</div><p>Você acertou <b>'+e+' de '+JG_R+'</b>'+(isProf()?'':' e ganhou <b>+'+jg.xp+' XP</b> 🔥')+'</p><div class="stack">'+jgBtn('jgDeNovo',null,'🔁 Jogar de novo','primary block')+jgBtn('jgSair',null,'🎮 Escolher outro jogo','ghost block')+'</div></div></div>'; }
  h+='<div class="jg-masc"><span class="jg-coruja">'+MASCOTE+'</span><div class="jg-balao">'+jg.ronda.perg+'</div></div>';
  h+='<div class="jg-area">'+MOTOR[jg.g.motor].render(jg)+'</div>';
  if(jg.fb){ var M=MOTOR[jg.g.motor], certa=M.certa?M.certa(jg.ronda):jg.ronda.certaTxt;
    h+='<div class="jg-fb '+(jg.fb.ok?'ok':'bad')+'" id="jgFb"><div class="jg-fb-tit">'+jg.fb.msg+'</div>'+(jg.fb.ok?'':'<p style="margin:6px 0"><b>Resposta certa:</b> '+certa+'</p>')+(jg.ronda.exp&&jg.ronda.exp.length?'<ol>'+jg.ronda.exp.map(function(s){return '<li>'+s+'</li>';}).join('')+'</ol>':'')+jgBtn('jgProxima',null,jg.k>=JG_R-1?'Ver resultado 🏆':'Próxima ➜','primary block')+'</div>'; }
  return h+'</div>'; }
function jgPaint(){ var jg=ST.jg; if(!jg) return; var tb=document.getElementById('tabBody'); if(tb) tb.innerHTML=jgTela(jg.tid); }
function jgNovaRonda(){ var jg=ST.jg, r=R(hashStr(jg.g.id)+jg.seed*7919+jg.k*104729+jg.tent*31); jg.ronda=jg.g.gen(r,jg.k); jg.cur=MOTOR[jg.g.motor].ini(jg.ronda); jg.fb=null; }
function confete(){ var c=document.createElement('div'); c.className='confete'; c.setAttribute('aria-hidden','true'); var cores=['#FFC93C','#E53935','#1E88E5','#43A047','#7E57C2','#FB8C00'];
  for(var i=0;i<32;i++){ var s=document.createElement('i'); s.style.left=Math.random()*100+'%'; s.style.background=cores[i%cores.length]; s.style.animationDelay=(Math.random()*.4)+'s'; s.style.transform='rotate('+(Math.random()*360)+'deg)'; c.appendChild(s); }
  document.body.appendChild(c); setTimeout(function(){ c.remove(); },2200); try{ if(navigator.vibrate) navigator.vibrate(40); }catch(e){} }
async function jgResolver(ok){ var jg=ST.jg; if(!jg||jg.fb||ok==null) return;
  jg.fb={ok:ok,msg:(ok?JG_OK:JG_ERR)[Math.floor(Math.random()*(ok?JG_OK:JG_ERR).length)]}; jg.res.push(ok);
  if(ok) confete(); jgPaint(); var f=document.getElementById('jgFb'); if(f) f.scrollIntoView({behavior:'smooth',block:'center'});
  if(ok&&!isProf()&&TBY[jg.tid]){ var ac=Object.assign({},(ST.prog[jg.tid]&&ST.prog[jg.tid].acertos)||{}); var kk='j:'+jg.g.id+':'+jg.seed+':'+jg.k; if(ac[kk]===undefined){ ac[kk]=true; await saveProg(jg.tid,{acertos:ac}); updHdr(jg.tid); } } }
A.jgAbrir=function(el){ var tid=el.dataset.t, g=(JOGOS[tid]||[]).filter(function(x){return x.id===el.dataset.g;})[0]; if(!g) return; var seed=0; try{ seed=(+localStorage.getItem('jgseed-'+g.id)||0)+1; localStorage.setItem('jgseed-'+g.id,seed); }catch(e){ seed=Date.now()%100000; }
  ST.jg={tid:tid,g:g,seed:seed,k:0,tent:0,res:[]}; jgNovaRonda(); jgPaint(); window.scrollTo(0,0); };
A.jgSair=function(){ var tid=ST.jg&&ST.jg.tid; ST.jg=null; var tb=document.getElementById('tabBody'); if(tb&&tid) tb.innerHTML=jgListaHTML(tid); window.scrollTo(0,0); };
A.jgDeNovo=function(){ var jg=ST.jg; if(!jg) return; A.jgAbrir({dataset:{t:jg.tid,g:jg.g.id}}); };
A.jgProxima=async function(){ var jg=ST.jg; if(!jg||!jg.fb) return; jg.k++; window.scrollTo(0,0);
  if(jg.k>=JG_R){ var e=jg.res.filter(Boolean).length; jg.fim=true; jg.xp=e*3+2; try{ if(e>jgMelhor(jg.g.id)) localStorage.setItem('jgbest-'+jg.g.id,e); }catch(x){} jgPaint(); if(e>=4) confete();
    if(!isProf()){ logEv('jogo',jg.tid,{jogo:jg.g.nome,acertos:e,de:JG_R},0); await addXP(jg.xp); } return; }
  jgNovaRonda(); jgPaint(); };
A.jgEscolhe=function(el){ var jg=ST.jg; if(!jg||jg.fb) return; var v=+el.dataset.v; jg.cur.pick=v; jgResolver(v===jg.ronda.certa); };
/* ================= PORTUGUÊS: página do assunto ================= */
var PT_TEORIA={
'pt4-2':`<h3>Cada texto tem um jeitinho</h3><p>Os textos servem para coisas diferentes. Olhe as <b>pistas</b> para saber qual é qual:</p>
<div class="ex"><b>📝 Bilhete</b> — um recado curto para alguém.<ol><li>Tem para quem é: “Pedro,”</li><li>Tem o recado: “fui ao mercado”.</li><li>Tem quem escreveu: “Beijos, mamãe.”</li></ol></div>
<div class="ex"><b>📰 Notícia</b> — conta um fato que aconteceu de verdade.<ol><li>Diz <b>onde</b> e <b>quando</b>: “Recife, 12 de março”.</li><li>Conta o que aconteceu, quem participou.</li></ol></div>
<div class="ex"><b>🦊 Fábula</b> — historinha curta com bichos que falam e agem como gente.<ol><li>No final tem uma <b>moral</b>: um ensinamento.</li></ol></div>
<div class="ex"><b>🔢 Problema matemático</b> — um texto com números e uma <b>pergunta</b> para resolver com conta.<ol><li>“Ana tinha 24 figurinhas e ganhou 15. Quantas tem agora?”</li></ol></div>`
};
function ptTopico(id){ return PORTUGUES_TOPICS.filter(function(t){return t.id===id;})[0]; }
async function vPt(id,tab){ var t=ptTopico(id); if(!t){ location.hash='#/assuntos'; return; }
  tab=tab||ST.tab[id]||(JOGOS[id]?'jogos':'aprender'); ST.tab[id]=tab; var prof=isProf();
  var h='<div class="row wrap"><span class="badge">'+t.ano+'</span><span class="badge gray">Português</span></div><h1 style="margin-top:8px">'+esc(t.nome)+'</h1>';
  var tabs=(JOGOS[id]?[['jogos','🎮 Jogar']]:[]).concat([['aprender','📖 Aprender'],['ex','✏️ Exercícios'],['videos','🎬 Vídeos'],['pdfs','📄 PDFs']]); if(!tabs.some(function(x){return x[0]===tab;})) tab=tabs[0][0];
  h+='<div class="tabs" role="tablist">'+tabs.map(function(x){return '<button role="tab" aria-selected="'+(tab===x[0])+'" class="'+(tab===x[0]?'on':'')+'" data-a="ptTab" data-id="'+id+'" data-v="'+x[0]+'">'+x[1]+'</button>';}).join('')+'</div><div id="tabBody"></div>';
  page({title:'Português',sub:t.ano,back:true,nav:prof?'conteudo':'assuntos',body:h});
  if(!prof) logEv('assunto',id);
  var tb=document.getElementById('tabBody');
  if(tab==='jogos') tb.innerHTML=jgTela(id);
  else if(tab==='ex') renderQuiz(id);
  else if(tab==='videos') renderVideos(tb,{disciplina:'Português',assunto:t.nome,nome:t.nome,ano:t.ano});
  else if(tab==='aprender') tb.innerHTML='<div class="card teoria">'+fx(PT_TEORIA[id]||PT5_TEORIA[id]||'')+'</div><button class="btn gold block" style="margin-top:12px" data-a="ptTab" data-id="'+id+'" data-v="ex">✏️ Agora vamos treinar!</button>'+(JOGOS[id]?'<button class="btn ghost block" style="margin-top:8px" data-a="ptTab" data-id="'+id+'" data-v="jogos">🎮 Ou jogar os joguinhos</button>':'');
  else { tb.innerHTML='<div class="loading">Carregando…</div>'; var L=[]; try{ L=((await server('materiais',{acao:'listar',disciplina:'Português'})).materiais||[]).filter(function(m){return m.assunto===t.nome;}); }catch(e){}
    L.forEach(function(m){ (ST.mats=ST.mats||{})[m.id]=m; }); if(prof) await getAlunos();
    tb.innerHTML=(L.length?'<div class="stack">'+L.map(matItem).join('')+'</div>':'<p class="empty">'+(prof?'Nenhum PDF neste assunto ainda.':'O professor ainda não mandou PDFs deste assunto.')+'</p>')+(prof?'<button class="btn gold block" style="margin-top:10px" data-a="novoMat" data-disc="Português" data-ano="'+t.ano+'" data-assunto="'+esc(t.nome)+'">+ Enviar PDF para este assunto</button>':''); }
}
/* Exercícios de Português: banco escrito (PT_EX) + questões dos joguinhos, embaralhados por lista */
var PT_GEN={'pt4-2':[[genGenero,0],[genPista,1]]};
function ptLista(id,seed){ var r=R(hashStr(id)+(seed||0)*7919), out=[], vistos={};
  function add(g){ var k=stripTxt(g.q+'|'+g.a); if(vistos[k]) return; vistos[k]=1; out.push(g); }
  (PT_EX[id]||[]).forEach(function(e){ add({q:e[0],a:e[1],o:e[2],s:e[3]}); });
  var gs=PT_GEN[id]||[], extra=0;
  for(var t=0;t<60&&extra<8&&gs.length;t++){ var gg=gs[t%gs.length], ro=gg[0](R(hashStr(id)+seed*131+t*7919),gg[1]+t); if(!ro||!ro.opts) continue; var n=out.length;
    add({q:(ro.visual||'')+ro.perg,a:ro.certaTxt,o:ro.opts.filter(function(x){return x!==ro.certaTxt;}),s:ro.exp}); if(out.length>n) extra++; }
  return r.sh(out).slice(0,20); }
// visão do professor: como o aluno está indo nos exercícios de Português
function ptProgHTML(a,prog){ var L=PORTUGUES_TOPICS.filter(function(t){return prog[t.id]||t.ano===a.ano;}); if(!L.length) return '';
  return '<h2>📚 Exercícios de Português</h2><div class="stack">'+L.map(function(t){ var ac=(prog[t.id]&&prog[t.id].acertos)||{}, ks=Object.keys(ac), ok=ks.filter(function(k){return ac[k]===true;}).length;
    return '<div class="item"><div class="grow"><b>'+esc(t.nome)+'</b><span class="small muted">'+esc(t.ano)+'</span></div>'+(ks.length?'<span class="badge '+(ok/ks.length>=0.7?'ok':ok/ks.length>=0.4?'gray':'bad')+'">'+ok+' de '+ks.length+' de primeira</span>':'<span class="badge gray">não começou</span>')+'</div>'; }).join('')+'</div>'; }
A.ptTab=function(el){ ST.tab[el.dataset.id]=el.dataset.v; vPt(el.dataset.id,el.dataset.v); window.scrollTo(0,0); };

/* ================= NIVELAMENTO DE PORTUGUÊS (5º ano) =================
   Resultado por assunto: sabe (2/2), parcial (1/2) ou reforçar (0/2). Não entra no progresso. */
// 2 perguntas sorteadas do banco de cada assunto do 5º ano (texto-base vai na área de cima, a pergunta no balão)
var PT5_HAB={'pt4-2':'gêneros: bilhete, notícia, fábula e problema','pt5-1':'interpretar e deduzir','pt5-2':'reconhecer gêneros','pt5-3':'sílaba tônica, acento e ortografia','pt5-4':'artigo, numeral, pronome e advérbio','pt5-5':'tempos verbais e concordância','pt5-6':'pontuação e discurso'};
function ptDiag5(seed){ var r=R(seed*977+13), out=[];
  PORTUGUES_TOPICS.filter(function(t){return t.ano==='5º ano';}).forEach(function(t){ r.sh((PT_EX[t.id]||[]).slice()).slice(0,2).forEach(function(e,i){
    var m=/^([\s\S]*?)(<div class="jg-texto[\s\S]*?<\/div>)([\s\S]*)$/.exec(e[0]), vis=m?m[2]:'', q=m?(m[3]||m[1]):e[0];
    out.push({key:t.id+'#'+i,disc:'Português',hab:PT5_HAB[t.id]||t.nome,t:{id:t.id,nome:t.nome,ano:t.ano},g:{q:q,a:e[1],visual:vis},opts:r.sh([e[1]].concat(e[2]))}); }); });
  return out; }
function ptDiagQs(seed){ return ptDiag5(seed); }
function ptDiagResumo(qs,res){ var por={}, ac=0, tot=0;
  qs.forEach(function(q){ if(q.disc!=='Português') return; tot++; var ok=!!res[q.key]; if(ok) ac++; var p=por[q.t.id]=por[q.t.id]||{c:0,n:0,falhou:[]}; p.n++; if(ok) p.c++; else p.falhou.push(q.hab); });
  var topicos={}, falhas={}; Object.keys(por).forEach(function(id){ var p=por[id]; topicos[id]=p.c===p.n?'sabe':p.c?'parcial':'reforcar'; if(p.falhou.length) falhas[id]=p.falhou; });
  return {nota:tot?Math.round(ac/tot*100):0,acertos:ac,total:tot,topicos:topicos,falhas:falhas}; }
var PT_NIVEL={sabe:['⭐','já sabe','ok'],parcial:['🌤️','mais ou menos','gray'],reforcar:['🌱','vamos reforçar','bad']};

/* ================= ABA JOGOS + QUIZ DAS CONTAS (× ÷ + −) =================
   Contra o relógio: passa sozinho para a próxima conta, cada erro soma TAB_PEN segundos.
   Recorde = menor tempo final de cada modo. Cada modo tem 100 combinações fixas de contas; cada partida sorteia uma. */
var TAB_N=10, TAB_PEN=3, TAB_COMB=100;
var OPS={x:{s:'×',nome:'Tabuada',emoji:'✖️'},d:{s:'÷',nome:'Divisão',emoji:'➗'},s:{s:'+',nome:'Soma',emoji:'➕'},m:{s:'−',nome:'Subtração',emoji:'➖'}};
var NIVEIS={1:['Fácil','até 20'],2:['Médio','até 100'],3:['Difícil','até 1.000']};
function tabRecorde(k){ try{ var r=JSON.parse(localStorage.getItem('tab-rec2-'+(ST.me&&ST.me.id)+'-'+k)||'null'); return r; }catch(e){ return null; } }
function tabSalvaRec(k,v){ try{ localStorage.setItem('tab-rec2-'+(ST.me&&ST.me.id)+'-'+k,JSON.stringify(v)); }catch(e){} }
function fmtT(s){ s=Math.max(0,s); var m=Math.floor(s/60), r=s-m*60; return (m?m+':'+(r<10?'0':''):'')+r.toFixed(1).replace('.',',')+(m?'':'s'); }
function medalha(t){ return t<=25?'🥇':t<=45?'🥈':'🥉'; }
// k = operação + opção: x7, xmix, d4, dmix, s1..s3, m1..m3, c1..c100
function tabNome(k){ var o=k[0], v=k.slice(1); if(o==='x') return v==='mix'?'Tabuada misturada':'Tabuada do '+v; if(o==='d') return v==='mix'?'Divisão misturada':'Divisão por '+v; return OPS[o].nome+' '+NIVEIS[v][0].toLowerCase()+' ('+NIVEIS[v][1]+')'; }
function recTxt(k,alt){ var r=tabRecorde(k); return r?medalha(r.t)+' '+fmtT(r.t):alt; }
async function vJogos(){
  tabPararRelogio(); var me=ST.me, meuAno=me&&me.ano, op=ST.jogoOp||'x';
  var h='<div class="card kidcard" style="text-align:center"><div style="font-size:50px;line-height:1">⏱️</div><h1 style="margin:6px 0 2px">Quiz das contas</h1><p class="muted" style="margin:0">'+TAB_N+' contas contra o relógio. Responda o mais rápido que conseguir! Cada erro soma +'+TAB_PEN+'s. São '+TAB_COMB+' combinações de contas em cada modo, sorteadas a cada partida. Jogue quantas vezes quiser e bata seu recorde! 🏆</p></div>';
  h+='<div class="op-tabs" role="tablist">'+Object.keys(OPS).map(function(o){ return '<button role="tab" aria-selected="'+(o===op)+'" class="'+(o===op?'on':'')+'" data-a="jogoOp" data-v="'+o+'"><span>'+OPS[o].s+'</span>'+OPS[o].nome+'</button>'; }).join('')+'</div>';
  if(op==='x'||op==='d'){
    h+='<h2>'+(op==='x'?'Escolha a tabuada':'Dividir por quanto?')+'</h2><div class="tab-grid">'+[2,3,4,5,6,7,8,9,10].map(function(n){ return '<button class="tab-btn" data-a="tabIni" data-v="'+op+n+'"><b>'+OPS[op].s+n+'</b><span>'+recTxt(op+n,'novo')+'</span></button>'; }).join('')+
      '<button class="tab-btn mix" data-a="tabIni" data-v="'+op+'mix"><b>🎲 Misturada</b><span>'+recTxt(op+'mix','todas juntas')+'</span></button></div>';
  } else {
    h+='<h2>Escolha o nível</h2><div class="stack">'+[1,2,3].map(function(n){ return '<button class="tab-btn lvl" data-a="tabIni" data-v="'+op+n+'"><b>'+['🟢','🟡','🔴'][n-1]+' '+NIVEIS[n][0]+'</b><span>Números '+NIVEIS[n][1]+' · '+recTxt(op+n,'novo')+'</span></button>'; }).join('')+'</div>';
  }
  var tops=TOPICS.filter(function(t){return JOGOS[t.id];}).concat(PORTUGUES_TOPICS.filter(function(t){return JOGOS[t.id];}));
  tops.sort(function(a,b){ return (a.ano===meuAno?0:1)-(b.ano===meuAno?0:1); });
  h+='<h2>Joguinhos por assunto</h2><div class="stack">'+tops.map(function(t){ var jj=JOGOS[t.id], pt=/^pt\d/.test(t.id); return '<a class="item" style="text-decoration:none" href="#/'+(pt?'pt':'assunto')+'/'+t.id+'/jogos"><span style="font-size:30px">'+jj[0].emoji+'</span><div class="grow"><span class="badge'+(t.ano===meuAno?'':' gray')+'">'+esc(t.ano)+' · '+(pt?'Português':'Matemática')+'</span><b style="display:block;margin-top:5px">'+strip(t.nome)+'</b><span class="small muted">🎮 '+jj.length+' jogos</span></div><span class="jg-play">▶</span></a>'; }).join('')+'</div>';
  page({title:'Jogos',sub:'Treine brincando',nav:'jogos',body:h});
}
A.jogoOp=function(el){ ST.jogoOp=el.dataset.v; vJogos(); };
// uma conta: {a, b, c (resposta), s (sinal)}
function tabConta(k,r){ var o=k[0], v=k.slice(1), a, b;
  if(o==='x'||o==='d'){ var n=v==='mix'?r.i(2,10):+v, m=r.i(1,10); return o==='x'?{a:n,b:m,c:n*m,s:'×',t:n}:{a:n*m,b:n,c:m,s:'÷',t:n}; }
  var max=[0,20,100,1000][+v], min=[0,1,10,100][+v];
  if(o==='s'){ a=r.i(min,Math.floor(max/2)); b=r.i(min>1?min:1,max-a); return {a:a,b:b,c:a+b,s:'+'}; }
  a=r.i(Math.max(min*2,5),max); b=r.i(1,a-1); return {a:a,b:b,c:a-b,s:'−'}; }
function tabErradas(q,r){ var c=q.c, e={}, cand=q.s==='×'?[c+q.a,c-q.a,c+q.b,c-q.b,c+1,c-1,c+10]:q.s==='÷'?[c+1,c-1,c+2,q.a-q.b,c*2,c+q.b%3+3]:[c+1,c-1,c+10,c-10,c+2,c-2,+String(c).split('').reverse().join(''),c+100,c-100];
  cand.forEach(function(x){ if(x>=0&&x!==c&&isFinite(x)) e[x]=1; }); return r.sh(Object.keys(e).map(Number)).slice(0,3); }
// sorteia uma das TAB_COMB combinações fixas do modo (a mesma combinação traz sempre as mesmas contas)
A.tabIni=function(el){ var k=el.dataset.v, ant=ST.tab_&&ST.tab_.k===k?ST.tab_.num:0, num;
  do{ num=1+Math.floor(Math.random()*TAB_COMB); }while(num===ant&&TAB_COMB>1);
  var r=R(hashStr('quiz|'+k)+num*7919), qs=[], vistos={};
  for(var t=0;qs.length<TAB_N&&t<300;t++){ var q=tabConta(k,r), key=q.a+q.s+q.b; if(vistos[key]&&t<150) continue; vistos[key]=1; q.opts=r.sh([q.c].concat(tabErradas(q,r))); qs.push(q); }
  ST.tab_={k:k,num:num,qs:qs,i:0,res:[],ini:Date.now()}; vTab(); window.scrollTo(0,0); tabRelogio(); };
function fmtN(x){ return String(x).replace(/\B(?=(\d{3})+(?!\d))/g,'.'); }
function tabTempo(g){ var err=g.res.filter(function(x){return x&&!x.ok;}).length; return ((g.fimEm||Date.now())-g.ini)/1000+err*TAB_PEN; }
function tabRelogio(){ tabPararRelogio(); ST.tabClock=setInterval(function(){ var g=ST.tab_, el=document.getElementById('tabClock'); if(!g||g.fim||!el){ tabPararRelogio(); return; } el.textContent=fmtT(tabTempo(g)); },100); }
function tabPararRelogio(){ if(ST.tabClock){ clearInterval(ST.tabClock); ST.tabClock=null; } }
function vTab(){ var g=ST.tab_; if(!g){ location.hash='#/jogos'; return; }
  if(g.fim) return vTabFim();
  var q=g.qs[g.i], resp=g.res[g.i], grande=String(q.a).length+String(q.b).length>5, rec=tabRecorde(g.k);
  var est=g.qs.map(function(_,k){ var v=g.res[k]; return '<span>'+(v==null?(k===g.i?'🔵':'⚪'):(v.ok?'⭐':'🌱'))+'</span>'; }).join('');
  var h='<div class="jg-topo"><b class="grow">'+OPS[g.k[0]].emoji+' '+esc(tabNome(g.k))+' · '+(g.i+1)+'/'+TAB_N+'</b><span class="badge gray" title="Combinação sorteada">#'+g.num+'</span><button class="btn sm ghost" data-a="tabSair">Sair</button></div>';
  h+='<div class="tab-clock"><span>⏱️ <b id="tabClock">'+fmtT(tabTempo(g))+'</b></span>'+(rec?'<span class="small muted">Recorde: '+medalha(rec.t)+' '+fmtT(rec.t)+'</span>':'<span class="small muted">Primeira vez!</span>')+'</div>';
  h+='<div class="jg-estrelas" style="flex-wrap:wrap;margin:6px 0">'+est+'</div>';
  h+='<div class="tab-conta"'+(grande?' style="font-size:34px"':'')+'>'+fmtN(q.a)+' '+q.s+' '+fmtN(q.b)+' = <span class="'+(resp?(resp.ok?'ok':'bad'):'')+'">'+(resp?fmtN(q.c):'?')+'</span></div>';
  h+='<div class="jg-opts c2">'+q.opts.map(function(o,k){ var cls=''; if(resp){ if(o===q.c) cls=' certo'; else if(resp.pick===k) cls=' errado'; } return '<button class="jg-opt'+cls+'" style="font-size:28px;min-height:74px" data-a="tabResp" data-v="'+k+'"'+(resp?' disabled':'')+'>'+fmtN(o)+'</button>'; }).join('')+'</div>';
  if(resp&&!resp.ok) h+='<div class="err" style="margin-top:12px;text-align:center;font-weight:800">+'+TAB_PEN+'s · o certo é '+fmtN(q.c)+'</div>';
  page({title:'Quiz das contas',nav:'jogos',body:h}); }
function tabDica(q){ var a=q.a,b=q.b;
  if(q.s==='÷') return 'pense na tabuada do '+b+': '+b+' × '+q.c+' = '+fmtN(a)+'.';
  if(q.s==='+') return a>=10||b>=10?'some as dezenas (e centenas), depois as unidades; se passar de 9, vai um.':'comece pelo maior e conte para a frente.';
  if(q.s==='−') return a>=20?'confira somando: '+fmtN(q.c)+' + '+fmtN(b)+' = '+fmtN(a)+'.':'conte para a frente de '+b+' até '+a+'.';
  if(a===2||b===2) return 'vezes 2 é o dobro.'; if(a===10||b===10) return 'vezes 10 é colocar um zero no final.'; if(a===5||b===5) return 'vezes 5 é a metade de vezes 10.'; if(a===9||b===9){ var o=a===9?b:a; return '9 × '+o+' = 10 × '+o+' − '+o+'.'; } return b+' grupos de '+a+'.'; }
A.tabResp=function(el){ var g=ST.tab_, q=g.qs[g.i], k=+el.dataset.v; if(!g||g.res[g.i]||g.fim) return; var ok=q.opts[k]===q.c; g.res[g.i]={ok:ok,pick:k}; vTab();
  var i=g.i; setTimeout(function(){ if(ST.tab_!==g||g.i!==i) return; if(g.i<TAB_N-1){ g.i++; vTab(); } else { g.fimEm=Date.now(); g.fim=true; tabFinal(); } }, ok?300:1200); };
A.tabSair=function(){ if(ST.tab_&&!ST.tab_.fim&&ST.tab_.res.length&&!confirmar('Sair do quiz? Essa partida não vai contar.')) return; tabPararRelogio(); ST.tab_=null; location.hash='#/jogos'; vJogos(); };
async function tabFinal(){ tabPararRelogio(); var g=ST.tab_, a=g.res.filter(function(x){return x.ok;}).length, rec=tabRecorde(g.k);
  g.t=Math.round(tabTempo(g)*10)/10; g.seg=Math.round((g.fimEm-g.ini)/1000); g.ant=rec;
  g.novoRec=!rec||g.t<rec.t; if(g.novoRec) tabSalvaRec(g.k,{t:g.t,a:a});
  vTab(); if(g.novoRec||a===TAB_N) confete(); if(!isProf()){ logEv('jogo','tabuada',{jogo:tabNome(g.k),comb:g.num,acertos:a,de:TAB_N,seg:g.seg,tempo:g.t},0); await addXP(a); } }
function vTabFim(){ var g=ST.tab_, a=g.res.filter(function(x){return x.ok;}).length, erradas=g.qs.filter(function(_,k){return !g.res[k].ok;});
  var h='<div class="jg-fim"><div class="jg-trofeu">'+medalha(g.t)+'</div><h2>'+(g.novoRec?(g.ant?'Novo recorde! 🎉':'Primeiro tempo registrado!'):a===TAB_N?'Todas certas!':'Boa! Tente de novo para baixar o tempo.')+'</h2>';
  h+='<div class="small muted">Combinação #'+g.num+' de '+TAB_COMB+'</div><div class="tab-tempo">'+fmtT(g.t)+'</div><p style="font-size:16px;margin:4px 0">Acertou <b>'+a+' de '+TAB_N+'</b>'+(erradas.length?' · '+erradas.length+' erro(s) = +'+(erradas.length*TAB_PEN)+'s':' · sem erros!')+'</p>';
  if(g.ant) h+='<p class="small muted" style="margin:2px 0">'+(g.novoRec?'Recorde anterior: '+fmtT(g.ant.t)+' (melhorou '+fmtT(Math.round((g.ant.t-g.t)*10)/10)+')':'Seu recorde: '+medalha(g.ant.t)+' '+fmtT(g.ant.t)+' · faltaram '+fmtT(Math.round((g.t-g.ant.t)*10)/10))+'</p>';
  h+=(isProf()?'':'<p class="small muted">+'+a+' XP</p>')+'</div>';
  if(erradas.length) h+='<h2>Para lembrar 🧠</h2><div class="card">'+erradas.map(function(q){return '<div style="font-size:20px;font-weight:800;margin:6px 0 0">'+fmtN(q.a)+' '+q.s+' '+fmtN(q.b)+' = '+fmtN(q.c)+'</div><div class="small muted">'+tabDica(q)+'</div>';}).join('')+'</div>';
  h+='<button class="btn gold block jg-conferir" style="margin-top:12px" data-a="tabIni" data-v="'+g.k+'">🔁 Jogar de novo (nova combinação)</button><a class="btn ghost block" style="margin-top:10px" href="#/jogos">Escolher outro</a>';
  page({title:'Quiz das contas',nav:'jogos',body:h}); }
