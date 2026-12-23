/* ================= JOGOS (Português do 5º ano: Gêneros curtos; Matemática do 5º ano: Horas) =================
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
/* ================= CONTEÚDO — MATEMÁTICA 5º ANO: HORAS ================= */
function jhP(x){ return (x<10?'0':'')+x; }
function jhHM(h,m){ return jhP(h)+':'+jhP(m); }
function jhDur(t){ var h=Math.floor(t/60),m=t%60; if(!h) return m+' min'; return h+' h'+(m?' e '+m+' min':''); }
function jhPer(h){ return h<12?'da manhã':h<18?'da tarde':'da noite'; }
function jhFala(h,m){ var x=h%12||12; return x+(m===0?'':m===30?' e meia':' e '+m)+' '+jhPer(h); }
function jhRel(h,m,w){ w=w||190; var s='<svg class="jg-svg" viewBox="0 0 120 120" width="'+w+'" height="'+w+'" role="img" aria-label="Relógio de ponteiros"><circle cx="60" cy="60" r="56" fill="#FFF6DA" stroke="#0E1B3D" stroke-width="3"/>';
  for(var k=0;k<60;k++){ var a=k*Math.PI/30,r1=k%5?51:47; s+='<line x1="'+(60+r1*Math.sin(a)).toFixed(1)+'" y1="'+(60-r1*Math.cos(a)).toFixed(1)+'" x2="'+(60+54*Math.sin(a)).toFixed(1)+'" y2="'+(60-54*Math.cos(a)).toFixed(1)+'" stroke="#0E1B3D" stroke-width="'+(k%5?0.8:2)+'"/>'; }
  for(var q=1;q<=12;q++){ var b=q*Math.PI/6; s+='<text x="'+(60+39*Math.sin(b)).toFixed(1)+'" y="'+(60-39*Math.cos(b)+4.5).toFixed(1)+'" text-anchor="middle" font-size="13" font-weight="700" fill="#0E1B3D">'+q+'</text>'; }
  var ah=((h%12)+m/60)*Math.PI/6, am=m*Math.PI/30;
  s+='<line x1="60" y1="60" x2="'+(60+22*Math.sin(ah)).toFixed(1)+'" y2="'+(60-22*Math.cos(ah)).toFixed(1)+'" stroke="#C0392B" stroke-width="6" stroke-linecap="round"/><line x1="60" y1="60" x2="'+(60+33*Math.sin(am)).toFixed(1)+'" y2="'+(60-33*Math.cos(am)).toFixed(1)+'" stroke="#1F6FEB" stroke-width="3.5" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#0E1B3D"/></svg>';
  return '<div class="jg-center">'+s+'</div>'; }
function jhDig(txt){ return '<div class="jg-center"><span class="jg-big" style="display:inline-block;background:#0E1B3D;color:#7CFC9A;border-radius:14px;padding:6px 16px;font-family:ui-monospace,Menlo,Consolas,monospace">'+txt+'</span></div>'; }
/* ⏰ ler o relógio de ponteiros */
function genHoraLer(r,k){ var h=r.i(1,12), n=k<2?r.p([12,6,3,9]):r.i(1,11), m=(n%12)*5, nx=h%12+1, ok=h+':'+jhP(m);
  return mkEsc(r,{visual:jhRel(h,m),perg:'Que horas o relógio está marcando? ⏰',certa:ok,erradas:[(n%12||12)+':'+jhP((h*5)%60),nx+':'+jhP(m),h+':'+jhP(n%12),h+':'+jhP((m+5)%60)],cols:2,
   exp:['Ponteiro <b style="color:#C0392B">pequeno</b> (hora): '+(m?'passou do '+h+' → '+h+' horas.':'no '+h+' → '+h+' horas.'),(m?'Ponteiro <b style="color:#1F6FEB">grande</b> (minutos): no '+n+' → '+n+' × 5 = '+m+' minutos.':'Ponteiro <b style="color:#1F6FEB">grande</b> no 12: hora cheia, 00 minutos.'),'São '+ok+'.']}); }
/* ⏳ quanto falta para a hora cheia */
function genHoraFalta(r,k){ var h=r.i(7,21), m=r.p([30,45,50,40,15,20,25,35,55,10]), f=60-m;
  return mkEsc(r,{visual:jhDig(jhHM(h,m)+' → '+jhHM(h+1,0)),perg:'Agora são <b>'+jhHM(h,m)+'</b>. Quanto tempo falta para as <b>'+jhHM(h+1,0)+'</b>? ⏳',certa:f+' min',erradas:[(100-m)+' min',m+' min',(f+10)+' min',(f+5)+' min'],cols:2,
   exp:['1 hora tem <b>60</b> minutos (não 100!).','Falta = 60 − '+m+' = <b>'+f+' minutos</b>.']}); }
/* 🌉 ponte do tempo */
function genHoraPonte(r,k){ var h1=r.i(8,19), m1=r.p([30,40,45,50,15,20]), t=r.p([45,60,70,75,80,90,100,105,120]), T=h1*60+m1+t, h2=Math.floor(T/60), m2=T%60, a=60-m1;
  var pas=[jhHM(h1,m1)+' → '+jhHM(h1+1,0)+': <b>'+a+' min</b>']; if(h2>h1+1) pas.push(jhHM(h1+1,0)+' → '+jhHM(h2,0)+': <b>'+(h2-h1-1)+' h</b>'); if(m2&&h2>h1) pas.push(jhHM(h2,0)+' → '+jhHM(h2,m2)+': <b>'+m2+' min</b>'); if(h2===h1) pas=[jhHM(h1,m1)+' → '+jhHM(h2,m2)+': <b>'+t+' min</b>'];
  var ing=(h2-h1)*60+Math.abs(m2-m1);
  return mkEsc(r,{visual:jhDig(jhHM(h1,m1)+' 🌉 '+jhHM(h2,m2)),perg:'O filme começou às <b>'+jhHM(h1,m1)+'</b> e acabou às <b>'+jhHM(h2,m2)+'</b>. Quanto tempo durou? 🎬',certa:jhDur(t),erradas:[jhDur(ing),jhDur(t+60),jhDur(t+10),t>60?jhDur(t-60):jhDur(t+20)],cols:2,
   exp:['Faça a ponte, pulando de pedaço em pedaço:'].concat(pas,['Total: <b>'+jhDur(t)+'</b>.'])}); }
/* 🌙 relógio digital → como falamos */
function genHoraDigital(r,k){ var h=r.i(13,23), m=r.p([0,30,15,45]), x=h-12, sf=m===0?'':m===30?' e meia':' e '+m, ok=jhFala(h,m);
  return mkEsc(r,{visual:jhDig(jhHM(h,m)),perg:'O relógio digital mostra <b>'+jhHM(h,m)+'</b>. Como a gente fala? 🌙',certa:ok,erradas:[((h-10)%12||12)+sf+' '+jhPer(h),(x%12+1)+sf+' '+jhPer(h),x+sf+' da manhã',(x%12+2)+sf+' '+jhPer(h)],
   exp:['Depois do meio-dia, <b>tire 12</b>: '+h+' − 12 = '+x+'.',(h<18?'Até 17:59 é tarde.':'Das 18:00 em diante é noite.'),'Fala-se: <b>'+ok+'</b>.']}); }
/* 🚀 que horas serão */
function genHoraSerao(r,k){ var h=r.i(7,20), m=r.p([30,40,45,50,15,20]), d=r.p([30,45,20,90,60,35]), T=h*60+m+d, H=Math.floor(T/60), M=T%60, dh=Math.floor(d/60), soma=m+d%60, ok=jhHM(H,M);
  return mkEsc(r,{visual:jhDig(jhHM(h,m)+' + '+jhDur(d)),perg:'São <b>'+jhHM(h,m)+'</b>. Que horas serão daqui a <b>'+jhDur(d)+'</b>? 🚀',certa:ok,erradas:[soma>=60?(h+dh)+':'+soma:jhHM(H+1,M),jhHM(H,(M+10)%60),jhHM(H+1,M),jhHM(Math.max(0,H-1),M)],cols:2,
   exp:['Horas: '+h+' + '+dh+' = '+(h+dh)+'. Minutos: '+m+' + '+(d%60)+' = '+soma+'.',soma>=60?'Passou de 60! Tire 60 ('+soma+' − 60 = '+(soma-60)+') e suba 1 hora.':'Não passou de 60: fica assim mesmo.','Serão <b>'+ok+'</b>.']}); }
/* Rodadas adicionais dos mesmos cinco jogos. Sementes negativas são revisão;
   sementes positivas continuam representando exatamente as rodadas anteriores. */
function jhTempo(t){t=((t%1440)+1440)%1440;return jhHM(Math.floor(t/60),t%60);}
function genHoraLerNovo(r,k){var h=r.i(1,12),m=r.i(1,59),ok=h+':'+jhP(m),base=Math.floor(m/5)*5;
 return mkEsc(r,{visual:jhRel(h,m),perg:'Leia também os risquinhos pequenos: que horário aparece neste relógio?',certa:ok,erradas:[(h%12+1)+':'+jhP(m),h+':'+jhP((m+1)%60),h+':'+jhP((base===m?m+5:base)%60)],cols:2,exp:['O ponteiro curto indica '+h+'.','Conte de 5 em 5 e depois os risquinhos de 1 em 1: '+base+' + '+(m-base)+' = '+m+' minutos.','Hora: '+ok+'.']});}
function genHoraFaltaNovo(r,k){var h=r.i(8,21),m=r.i(1,59),f=60-m,ok=f+' min';return mkEsc(r,{visual:jhDig(jhHM(h,m)),perg:'O sinal toca na próxima hora em ponto. Quantos minutos ainda faltam?',certa:ok,erradas:[(100-m)+' min',(f+5)+' min',(f===m?f-1:m)+' min',(f+10)+' min'],cols:2,exp:['A hora cheia seguinte é '+jhHM(h+1,0)+'.','60 − '+m+' = '+f+' minutos.']});}
function genHoraPonteNovo(r,k){var t=r.i(8,17)*60+r.i(0,59),d=r.i(8,95),ok=jhDur(d);return mkEsc(r,{visual:jhDig(jhTempo(t)+' → '+jhTempo(t+d)),perg:'Uma leitura começou no primeiro horário e terminou no segundo. Qual foi a duração?',certa:ok,erradas:[jhDur(d+60),jhDur(d+5),jhDur(d-5)],cols:2,exp:['Converta os horários em minutos: '+t+' e '+(t+d)+'.','Subtraia: '+(t+d)+' − '+t+' = '+d+' minutos.','Total: '+ok+'.']});}
function genHoraDigitalNovo(r,k){var h=r.i(0,12),m=r.p([0,5,10,15,20,25,30,35,40,45,50,55]),x=h%12||12,p=h<5?'da madrugada':h<12?'da manhã':'da tarde',sf=m===0?'':m===30?' e meia':' e '+m,ok=h===0&&m===0?'meia-noite':h===12&&m===0?'meio-dia':x+sf+' '+p;return mkEsc(r,{visual:jhDig(jhHM(h,m)),perg:'Que horário você diria em voz alta ao ver o visor?',certa:ok,erradas:[x+sf+' da noite',(x%12+1)+sf+' '+p,(x%12+2)+sf+' '+p],exp:[h===0?'00 é meia-noite e início do dia.':h===12?'12 marca o meio-dia.':'O horário ainda é antes do meio-dia.', 'O visor mostra '+jhHM(h,m)+': '+ok+'.']});}
function genHoraSeraoNovo(r,k){var t=(k%2===0?23:r.i(6,20))*60+r.i(30,59),d=r.i(35,85),ok=jhTempo(t+d),err=[jhTempo(t-d),jhTempo(t+d+60),jhTempo(t+d+5)];return mkEsc(r,{visual:jhDig(jhTempo(t)+' + '+d+' min'),perg:'A contagem começou agora. Que horário o visor mostrará ao acabar?',certa:ok,erradas:err,cols:2,exp:['Some os minutos: '+(t%60)+' + '+d+' = '+(t%60+d)+'.','A cada 60 minutos avance uma hora.'+(t+d>=1440?' Depois de 23:59, começa outro dia às 00:00.':''),'Resultado: '+ok+'.']});}
/* ================= CATÁLOGO DE JOGOS ================= */
function J(id,nome,emoji,motor,gen,desc){ return {id:id,nome:nome,emoji:emoji,motor:motor,gen:gen,desc:desc}; }
var JOGOS={
 '5-horas':[J('h-ler','Que horas são?','⏰','escolha',genHoraLer,'Leia o relógio de ponteiros'),J('h-falta','Quanto falta?','⏳','escolha',genHoraFalta,'Quanto falta para a hora cheia?'),J('h-ponte','Ponte do tempo','🌉','escolha',genHoraPonte,'Quanto tempo durou?'),J('h-digital','Dia ou noite?','🌙','escolha',genHoraDigital,'Do relógio digital para o jeito de falar'),J('h-serao','Que horas serão?','🚀','escolha',genHoraSerao,'Some o tempo e descubra a hora')],
 'pt4-2':[J('genero','Que texto é esse?','📚','escolha',genGenero,'Bilhete, notícia, fábula ou problema?'),J('pista','Caça-pistas','🔍','escolha',genPista,'Qual é o jeitinho de cada texto?')]
};
function temJogos(id){ return !!JOGOS[id]; }
function genHoraLerFacil(r,k){var h=r.i(1,12),m=r.p([0,5,10,15,20,25,30,35,40,45,50,55]),ok=h+':'+jhP(m);return mkEsc(r,{visual:jhRel(h,m),perg:'Leia a hora e conte de cinco em cinco. Que horas são?',certa:ok,erradas:[(h%12+1)+':'+jhP(m),h+':'+jhP((m+5)%60),h+':'+jhP((m+10)%60)],cols:2,exp:['O ponteiro pequeno indica '+h+' horas.','O grande indica '+m+' minutos.','Resposta: '+ok+'.']});}
function genHoraFaltaFacil(r,k){var h=r.i(8,20),m=r.p([10,15,20,25,30,35,40,45,50]),f=60-m;return mkEsc(r,{visual:jhDig(jhHM(h,m)+' → '+jhHM(h+1,0)),perg:'Quantos minutos faltam para a próxima hora cheia?',certa:f+' min',erradas:[(100-m)+' min',(f+5)+' min',(f+10)+' min'],cols:2,exp:['Uma hora tem 60 minutos.','60 − '+m+' = '+f+' minutos.']});}
function genHoraPonteFacil(r,k){var t=r.i(8,15)*60+r.p([0,15,30,45]),d=r.p([15,30,45,60,90]),ok=jhDur(d);return mkEsc(r,{visual:jhDig(jhTempo(t)+' → '+jhTempo(t+d)),perg:'Este foi o horário de início e de fim da aula. Quanto tempo a aula durou?',certa:ok,erradas:[jhDur(d+15),jhDur(d+30),jhDur(d+60)],cols:2,exp:['De '+jhTempo(t)+' até '+jhTempo(t+d)+' passam '+d+' minutos.','Total: '+ok+'.']});}
function genHoraDigitalFacil(r,k){var h=r.i(5,23),m=r.p([0,15,30,45]),x=h%12||12,sf=m===0?'':m===30?' e meia':' e '+m,p=h<12?'da manhã':h<18?'da tarde':'da noite',ok=h===12&&m===0?'meio-dia':x+sf+' '+p;return mkEsc(r,{visual:jhDig(jhHM(h,m)),perg:'Como falamos este horário no dia a dia?',certa:ok,erradas:[(x%12+1)+sf+' '+p,(x%12+2)+sf+' '+p,x+sf+' '+(p==='da manhã'?'da noite':'da manhã')],exp:[h>12?h+' − 12 = '+x+' horas.':'O visor marca '+h+' horas.','Minutos: '+m+'.','Resposta: '+ok+'.']});}
function genHoraSeraoFacil(r,k){var t=r.i(7,20)*60+r.p([0,15,30,45]),d=r.p([15,30,45,60,90]),ok=jhTempo(t+d);return mkEsc(r,{visual:jhDig(jhTempo(t)+' + '+d+' min'),perg:'Que horas serão depois desse tempo?',certa:ok,erradas:[jhTempo(t),jhTempo(t+d+15),jhTempo(t+d+60)],cols:2,exp:['Some '+d+' minutos ao horário inicial.','Quando completar 60 minutos, avance uma hora.','Resultado: '+ok+'.']});}
var HORA_JOGO_FACIL={'h-ler':genHoraLerFacil,'h-falta':genHoraFaltaFacil,'h-ponte':genHoraPonteFacil,'h-digital':genHoraDigitalFacil,'h-serao':genHoraSeraoFacil};
var HORA_JOGO_NOVO={'h-ler':genHoraLerNovo,'h-falta':genHoraFaltaNovo,'h-ponte':genHoraPonteNovo,'h-digital':genHoraDigitalNovo,'h-serao':genHoraSeraoNovo};
function jgChave(jg){return 'j:'+jg.g.id+':'+jg.seed+':'+jg.k;}
function jgAcertos(tid){return (ST.prog&&ST.prog[tid]&&ST.prog[tid].acertos)||{};}
function jgRespondidas(tid,gid){var prefix='j:'+gid+':';return Object.keys(jgAcertos(tid)).filter(function(k){return k.indexOf(prefix)===0;}).length;}

/* ================= MOTORES ================= */
var MOTOR={};
function jgBtn(a,v,txt,cls,extra){ return '<button class="btn '+(cls||'ghost')+'" data-a="'+a+'"'+(v!=null?' data-v="'+v+'"':'')+(extra||'')+'>'+txt+'</button>'; }
MOTOR.escolha={ ini:function(){ return {}; },
  render:function(jg){ var R_=jg.ronda, fb=jg.fb; return (R_.visual?'<div class="jg-vis">'+R_.visual+'</div>':'')+'<div class="jg-opts'+(R_.cols===2?' c2':'')+'">'+R_.opts.map(function(o,i){ var cls=''; if(fb){ if(i===R_.certa) cls=' certo'; else if(i===jg.cur.pick) cls=' errado'; } return '<button class="jg-opt'+cls+'" data-a="jgEscolhe" data-v="'+i+'"'+(fb?' disabled':'')+'>'+o+'</button>'; }).join('')+'</div>'; } };
/* ================= TELA DO JOGO ================= */
function jgPendentes(tid,gid){var ac=jgAcertos(tid),prefix='j:'+gid+':',seeds={};Object.keys(ac).forEach(function(key){if(key.indexOf(prefix)!==0)return;var p=key.slice(prefix.length).split(':'),seed=Number(p[0]),k=Number(p[1]);if(Number.isInteger(seed)&&Number.isInteger(k)&&k>=0&&k<JG_R)seeds[seed]=true;});var out=[];Object.keys(seeds).map(Number).sort(function(a,b){return a-b;}).forEach(function(seed){for(var k=0;k<JG_R;k++)if(ac[prefix+seed+':'+k]===undefined)out.push({seed:seed,k:k});});return out;}
function jgTotal(jg){return jg.pending?jg.pending.length:JG_R;}
function jgEstrelas(jg){ var h=''; for(var i=0;i<jgTotal(jg);i++) h+='<span>'+(i<jg.res.length?(jg.res[i]?'⭐':'☁️'):'⚪')+'</span>'; return '<div class="jg-estrelas" aria-label="'+jg.res.filter(Boolean).length+' estrelas">'+h+'</div>'; }
function jgMelhor(gid){ try{ return +localStorage.getItem('jgbest-'+gid)||0; }catch(e){ return 0; } }
function jgHoraRonda(g,seed,k){
 var vistos={},ro;
 for(var i=0;i<=k;i++){var tent=0,ch;
   do{var r=R(hashStr(g.id)+seed*7919+i*104729+tent*31);ro=(seed<=-1000000?HORA_JOGO_FACIL[g.id]:HORA_JOGO_NOVO[g.id])(r,i);ch=ro.perg+'|'+ro.visual;tent++;}while(vistos[ch]&&tent<100);
   vistos[ch]=1;
 }return ro;
}
function jgListaHTML(tid){ var L=JOGOS[tid]||[]; if(!L.length) return '';
  return '<div class="jg-masc"><span class="jg-coruja">'+MASCOTE+'</span><div class="jg-balao">Oi'+(ST.me&&!isProf()?', '+esc(primeiroNome(ST.me.nome)):'')+'! Escolha um jogo para brincar 👇</div></div><div class="stack">'+L.map(function(g){ var b=jgMelhor(g.id), feitas=jgRespondidas(tid,g.id); return '<button class="jg-card" data-a="jgAbrir" data-t="'+tid+'" data-g="'+g.id+'"><span class="jg-card-emoji">'+g.emoji+'</span><span class="grow"><b>'+g.nome+'</b><span class="small muted" style="display:block">'+g.desc+'</span>'+(b?'<span class="small">Recorde: '+emojiRep('⭐',b)+'</span>':'')+(feitas?'<span class="small" style="display:block">✓ '+feitas+' respondidas</span>':'')+'</span><span class="jg-play">▶</span></button>'+(HORA_JOGO_NOVO[g.id]&&!isProf()?'<button class="btn sm primary block" data-a="jgPend" data-t="'+tid+'" data-g="'+g.id+'">Responder pendentes ('+jgPendentes(tid,g.id).length+')</button>':'')+(HORA_JOGO_NOVO[g.id]?'<button class="btn sm ghost block" data-a="jgAbrir" data-t="'+tid+'" data-g="'+g.id+'" data-classico="1">Jogar questões originais</button>':'')+(feitas&&HORA_JOGO_NOVO[g.id]?'<button class="btn sm ghost block" data-a="jgHistorico" data-t="'+tid+'" data-g="'+g.id+'">Ver questões respondidas</button>':''); }).join('')+'</div>'; }
function jgTela(tid){ var jg=ST.jg; if(!jg||jg.tid!==tid) return jgListaHTML(tid);
  var h='<div class="jg"><div class="jg-topo"><button class="btn sm ghost" data-a="jgSair" aria-label="Sair do jogo">✕</button><b class="grow">'+jg.g.emoji+' '+jg.g.nome+'</b>'+jgEstrelas(jg)+'</div>';
  if(jg.pending)h+='<p class="small muted">Respondendo pendentes · '+Math.min(jg.res.length+1,jgTotal(jg))+' de '+jgTotal(jg)+'</p>';
  if(jg.fim){ var e=jg.res.filter(Boolean).length,total=jgTotal(jg); return h+'<div class="jg-fim"><div class="jg-trofeu">'+(e===total?'🏆':e>=3?'🥇':'💪')+'</div><h2>'+(e===total?'Perfeito! Você é craque!':e>=3?'Muito bem!':'Bora treinar mais um pouco!')+'</h2><div class="jg-fim-est">'+emojiRep('⭐',e)+emojiRep('☁️',total-e)+'</div><p>Você acertou <b>'+e+' de '+total+'</b>'+(isProf()?'':' e ganhou <b>+'+jg.xp+' XP</b> 🔥')+'</p><div class="stack">'+(jg.pending?'<button class="btn primary block" data-a="jgPend" data-t="'+jg.tid+'" data-g="'+jg.g.id+'">Responder mais pendentes</button>':jgBtn('jgDeNovo',null,'🔁 Jogar de novo','primary block'))+jgBtn('jgSair',null,'🎮 Escolher outro jogo','ghost block')+'</div></div></div>'; }
  var feito=jgAcertos(tid)[jgChave(jg)];if(jg.fb||feito!==undefined)h+='<div class="small muted" role="status">✓ '+((jg.fb?jg.fb.ok:feito)?'Questão acertada':'Questão respondida')+'</div>';
  h+='<div class="jg-masc"><span class="jg-coruja">'+MASCOTE+'</span><div class="jg-balao">'+jg.ronda.perg+'</div></div>';
  h+='<div class="jg-area">'+MOTOR[jg.g.motor].render(jg)+'</div>';
  if(jg.fb){ var M=MOTOR[jg.g.motor], certa=M.certa?M.certa(jg.ronda):jg.ronda.certaTxt;
    h+='<div class="jg-fb '+(jg.fb.ok?'ok':'bad')+'" id="jgFb"><div class="jg-fb-tit">'+jg.fb.msg+'</div>'+(jg.fb.ok?'':'<p style="margin:6px 0"><b>Resposta certa:</b> '+certa+'</p>')+(jg.ronda.exp&&jg.ronda.exp.length?'<ol>'+jg.ronda.exp.map(function(s){return '<li>'+s+'</li>';}).join('')+'</ol>':'')+jgBtn('jgProxima',null,jg.res.length>=jgTotal(jg)?'Ver resultado 🏆':'Próxima ➜','primary block')+'</div>'; }
  return h+'</div>'; }
function jgPaint(){ var jg=ST.jg; if(!jg) return; var tb=document.getElementById('tabBody'); if(tb) tb.innerHTML=jgTela(jg.tid); }
function jgNovaRonda(){ var jg=ST.jg, r=R(hashStr(jg.g.id)+jg.seed*7919+jg.k*104729+jg.tent*31); jg.ronda=jg.seed<0&&HORA_JOGO_NOVO[jg.g.id]?jgHoraRonda(jg.g,jg.seed,jg.k):jg.g.gen(r,jg.k); jg.cur=MOTOR[jg.g.motor].ini(jg.ronda); jg.fb=null; }
function confete(){ var c=document.createElement('div'); c.className='confete'; c.setAttribute('aria-hidden','true'); var cores=['#FFC93C','#E53935','#1E88E5','#43A047','#7E57C2','#FB8C00'];
  for(var i=0;i<32;i++){ var s=document.createElement('i'); s.style.left=Math.random()*100+'%'; s.style.background=cores[i%cores.length]; s.style.animationDelay=(Math.random()*.4)+'s'; s.style.transform='rotate('+(Math.random()*360)+'deg)'; c.appendChild(s); }
  document.body.appendChild(c); setTimeout(function(){ c.remove(); },2200); try{ if(navigator.vibrate) navigator.vibrate(40); }catch(e){} }
async function jgResolver(ok){ var jg=ST.jg; if(!jg||jg.fb||ok==null) return;
  jg.fb={ok:ok,msg:(ok?JG_OK:JG_ERR)[Math.floor(Math.random()*(ok?JG_OK:JG_ERR).length)]}; jg.res.push(ok);
  if(ok) confete(); jgPaint(); var f=document.getElementById('jgFb'); if(f) f.scrollIntoView({behavior:'smooth',block:'center'});
  if(!isProf()&&TBY[jg.tid]&&(ok||HORA_JOGO_NOVO[jg.g.id])){ var ac=Object.assign({},jgAcertos(jg.tid)); var kk=jgChave(jg); if(ac[kk]===undefined){ ac[kk]=ok; await saveProg(jg.tid,{acertos:ac}); updHdr(jg.tid); } } }
A.jgAbrir=function(el){ var tid=el.dataset.t, g=(JOGOS[tid]||[]).filter(function(x){return x.id===el.dataset.g;})[0]; if(!g) return; var seed=0; try{ seed=(+localStorage.getItem('jgseed-'+g.id)||0)+1; localStorage.setItem('jgseed-'+g.id,seed); }catch(e){ seed=Date.now()%100000; }
  if(HORA_JOGO_NOVO[g.id]&&!el.dataset.classico){var maior=0,prefix='j:'+g.id+':';Object.keys(jgAcertos(tid)).forEach(function(key){if(key.indexOf(prefix)===0){var n=Number(key.slice(prefix.length).split(':')[0]);if(n<=-1000000)maior=Math.max(maior,-n-999999);}});seed=-(999999+Math.max(seed,maior+1));}
  ST.jg={tid:tid,g:g,seed:seed,k:0,tent:0,res:[]}; jgNovaRonda(); jgPaint(); window.scrollTo(0,0); };
A.jgPend=function(el){var tid=el.dataset.t,g=(JOGOS[tid]||[]).find(function(x){return x.id===el.dataset.g;});if(!g||!HORA_JOGO_NOVO[g.id]||isProf())return;var p=jgPendentes(tid,g.id).slice(0,JG_R);if(!p.length){toast('Nenhuma questão pendente. Comece uma nova partida!');ST.jg=null;var tb=document.getElementById('tabBody');if(tb)tb.innerHTML=jgListaHTML(tid);return;}ST.jg={tid:tid,g:g,seed:p[0].seed,k:p[0].k,tent:0,res:[],pending:p,pendingIndex:0};jgNovaRonda();jgPaint();window.scrollTo(0,0);};
A.jgHistorico=function(el){var tid=el.dataset.t,g=(JOGOS[tid]||[]).filter(function(x){return x.id===el.dataset.g;})[0],tb=document.getElementById('tabBody');if(!g||!tb)return;var ac=jgAcertos(tid),prefix='j:'+g.id+':',ks=Object.keys(ac).filter(function(k){return k.indexOf(prefix)===0;});
 var pg=Math.max(0,Number(el.dataset.p)||0),ini=pg*20;
 var h='<button class="btn sm ghost" data-a="jgVoltar" data-t="'+tid+'">← Voltar aos jogos</button><h2>Questões respondidas · '+g.nome+'</h2><p class="small muted">'+ks.length+' registradas. As respostas erradas das partidas antigas não eram gravadas.</p>';
 ks.slice(ini,ini+20).forEach(function(key){var p=key.slice(prefix.length).split(':'),seed=+p[0],k=+p[1];if(!Number.isFinite(seed)||k<0||k>=JG_R)return;var ro=seed<0?jgHoraRonda(g,seed,k):g.gen(R(hashStr(g.id)+seed*7919+k*104729),k);h+='<div class="card"><span class="badge">✓ '+(ac[key]?'Acertada':'Respondida')+'</span>'+(ro.visual||'')+'<p>'+ro.perg+'</p><p class="small">Resposta certa: '+ro.certaTxt+'</p></div>';});
 h+='<div class="row wrap">'+(pg>0?'<button class="btn sm ghost" data-a="jgHistorico" data-t="'+tid+'" data-g="'+g.id+'" data-p="'+(pg-1)+'">Anterior</button>':'')+(ini+20<ks.length?'<button class="btn sm primary" data-a="jgHistorico" data-t="'+tid+'" data-g="'+g.id+'" data-p="'+(pg+1)+'">Mais questões</button>':'')+'</div>';tb.innerHTML=h;window.scrollTo(0,0);};
A.jgVoltar=function(el){ST.jg=null;var tb=document.getElementById('tabBody');if(tb)tb.innerHTML=jgListaHTML(el.dataset.t);};
A.jgSair=function(){ var tid=ST.jg&&ST.jg.tid; ST.jg=null; var tb=document.getElementById('tabBody'); if(tb&&tid) tb.innerHTML=jgListaHTML(tid); window.scrollTo(0,0); };
A.jgDeNovo=function(){ var jg=ST.jg; if(!jg) return; A.jgAbrir({dataset:{t:jg.tid,g:jg.g.id,classico:jg.seed>=0&&HORA_JOGO_NOVO[jg.g.id]?'1':''}}); };
A.jgProxima=async function(){ var jg=ST.jg; if(!jg||!jg.fb) return; if(jg.pending){jg.pendingIndex++;var next=jg.pending[jg.pendingIndex];if(next){jg.seed=next.seed;jg.k=next.k;}}else jg.k++; window.scrollTo(0,0);
  if(jg.pending?jg.pendingIndex>=jg.pending.length:jg.k>=JG_R){ var e=jg.res.filter(Boolean).length; jg.fim=true; jg.xp=e*3+2; try{ if(!jg.pending&&e>jgMelhor(jg.g.id)) localStorage.setItem('jgbest-'+jg.g.id,e); }catch(x){} jgPaint(); if(e>=4) confete();
    if(!isProf()){ logEv('jogo',jg.tid,{jogo:jg.g.nome,acertos:e,de:jgTotal(jg)},0); await addXP(jg.xp); } return; }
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
