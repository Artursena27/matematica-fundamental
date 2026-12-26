const fs=require('fs'),vm=require('vm');
const code=['core','t1','t1b','t2','t3','t3b','t3c','t9fig','t9','t9b','t5','teoria1','teoria2','teoria3','teoria4','teoria5','teoria6','didatica'].map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n')+'\nthis.TOPICS=TOPICS;this.lista=lista;';
const ctx={console};vm.createContext(ctx);vm.runInContext(code,ctx);
let bad=0;const ids={};
for(const t of ctx.TOPICS){ if(ids[t.id])console.log('DUP',t.id); ids[t.id]=1;
 for(let s=0;s<6;s++){ let L; try{L=ctx.lista(t,s);}catch(e){console.log('ERR',t.id,s,e.message);bad++;break;}
  if(L.length<20){console.log('SHORT',t.id,s,L.length);bad++;}
  for(const g of L){const txt=g.q+'|'+g.a+'|'+[].concat(g.s||'').join('|'); if(/NaN|undefined|Infinity|\[object|null/.test(txt)){console.log('BADTXT',t.id,txt.slice(0,300));bad++;break;}}
 }}
// alternativas escritas à mão: de 3 a 4 opções, todas diferentes entre si
for(const t of ctx.TOPICS) for(let s=0;s<30;s++) for(const g of ctx.lista(t,s)) if(g.o){ const o=[g.a].concat(g.o).map(String); if(new Set(o).size!==o.length||o.length<3||o.length>4||/NaN|undefined|Infinity|\[object|null/.test(o.join('|'))){ console.log('OPCOES',t.id,s,o); bad++; } }
console.log('topics',ctx.TOPICS.length,'bad',bad);
if(bad) process.exitCode=1;
// teoria e camada didática
const ctx2=ctx; vm.runInContext('this.TEORIA=TEORIA;this.INTRO=INTRO;this.fx=fx;this.didatTeste=didatTeste;',ctx2);
for(const t of ctx.TOPICS){ if(!ctx.TEORIA[t.id]&&!t.teoria)console.log('SEM TEORIA',t.id); if(!ctx.INTRO[t.id])console.log('SEM INTRO',t.id); const h=ctx.fx(ctx.TEORIA[t.id]||t.teoria||''); if(/\{[^}]*\/[^}]*\}/.test(h.replace(/<svg[\s\S]*?<\/svg>/g,'')))console.log('FX?',t.id); ctx.didatTeste(t); }
for(const k in ctx.INTRO) if(!ctx.TOPICS.find(t=>t.id===k)) console.log('INTRO órfã',k);
// jogos (Português do 5º ano) e nivelamento de Português do 5º ano
{
  const PT=[{id:'pt4-2',nome:'Gêneros curtos',ano:'5º ano'}].concat([1,2,3,4,5,6].map(i=>({id:'pt5-'+i,nome:'pt5-'+i,ano:'5º ano'})));
  const jc={console,esc:s=>String(s==null?'':s),ST:{},A:{},toast(){},isProf:()=>false,primeiroNome:s=>s,TBY:{},PORTUGUES_TOPICS:PT,document:{}};
  vm.createContext(jc);
  vm.runInContext(fs.readFileSync('src/core.js','utf8')+'\n'+fs.readFileSync('src/pt_ex.js','utf8')+'\n'+fs.readFileSync('src/jogos.js','utf8')+';this.JOGOS=JOGOS;this.MOTOR=MOTOR;this.JG_R=JG_R;this.ptDiagQs=ptDiagQs;this.ptLista=ptLista;',jc);
  let jbad=0, njogos=0, nr=0;
  const ruim=/NaN|undefined|Infinity|\[object|null/;
  for(const tid in jc.JOGOS) for(const g of jc.JOGOS[tid]){ njogos++;
    if(!jc.MOTOR[g.motor]){ console.log('MOTOR?',g.id); jbad++; continue; }
    for(let seed=1;seed<=40;seed++) for(let k=0;k<jc.JG_R;k++){ nr++;
      let ro; try{ ro=g.gen(jc.R(jc.hashStr(g.id)+seed*7919+k*104729),k); jc.MOTOR[g.motor].ini(ro); }catch(e){ console.log('ERRO',g.id,seed,k,e.message); jbad++; continue; }
      const txt=JSON.stringify(ro); if(ruim.test(txt)){ console.log('TXT',g.id,k,txt.slice(0,240)); jbad++; }
      if(g.motor==='escolha'){ if(!(ro.opts.length>=2&&ro.certa>=0&&ro.opts[ro.certa]===ro.certaTxt)){ console.log('OPTS',g.id,k,ro.opts,ro.certa); jbad++; } }
    } }
  // exercícios de Português: 20 por lista em todos os assuntos
  for(const t of PT) for(let seed=0;seed<4;seed++){ const L=jc.ptLista(t.id,seed); if(L.length<10){ console.log('PTLISTA',t.id,L.length); jbad++; } }
  // nivelamento de Português do 5º ano: 2 por assunto, alternativas válidas e sem repetir
  let nd=0;
  for(let seed=1;seed<=300;seed++){ const qs=jc.ptDiagQs(seed); nd++;
    if(qs.length!==PT.length*2){ console.log('PTDIAG tamanho',qs.length); jbad++; }
    const vist=new Set();
    for(const q of qs){ const okq=q.opts.length>=2&&q.opts.indexOf(q.g.a)>=0&&!ruim.test(JSON.stringify(q)); if(!okq){ console.log('PTDIAG',seed,q.key,q.opts,q.g.a); jbad++; }
      const k=q.key; if(vist.has(k)){ console.log('PTDIAG repetida',seed,q.key); jbad++; } vist.add(k); } }
  console.log('jogos',njogos,'rodadas',nr,'nivelamentos PT',nd,'bad',jbad); if(jbad) process.exitCode=1;
}

// planos de aula: tempos, gabaritos aceitos pela própria correção, alternativas e textos
{
  const ac={console,setInterval(){},document:{addEventListener(){},querySelector(){return null;}},navigator:{},localStorage:{getItem(){return null;},setItem(){}},location:{hash:''},MOCK:null,A:{},FORMS:{},CHANGE:{}};
  vm.createContext(ac);
  vm.runInContext(['core','t9fig','aula_2612','aulas'].map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n')+';this.AULAS=AULAS;this.AUT=AUT;this.auCampoOk=auCampoOk;this.auCertaTxt=auCertaTxt;this.auN=auN;this.poe=function(a,t){AU={a:a,s:Object.assign(auNovo(),{t:t}),T:auTelas(a),i:0};};this.n=n;',ac);
  let ab=0, nex=0; const erro=(...m)=>{ console.log('AULA',...m); ab++; }, ruim=/NaN|undefined|Infinity|\[object|null/, ids={};
  const limpa=h=>String(h).replace(/<[^>]+>/g,'').replace(/−/g,'-');
  for(const a of ac.AULAS){
    for(const u of a.alunos||[]) if(!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(u)) erro('código de aluno',a.id,u);
    for(const b of a.blocos){ const s=b.telas.reduce((k,t)=>k+t.min,0); if(s!==b.min) erro(b.id,'telas somam',s,'e o bloco tem',b.min);
      for(const t of b.telas){ if(!ac.AUT[t.tipo]) erro('tipo sem tela',t.tipo); if(ruim.test(JSON.stringify(t))) erro('texto',t.id);
        if(t.tipo==='video'&&(!/^[\w-]{11}$/.test(t.yt)||!/^\d+:\d\d$/.test(t.dur)||t.min!==0)) erro('vídeo',t.id);
        if(t.tipo==='nivel') for(const q of t.qs){ const o=[q.a].concat(q.o.map(x=>x[0])); if(new Set(o).size!==o.length||o.length!==4) erro('opções',q.id); }
        if(t.tipo==='qual') for(const q of t.qs) if(!t.ops.some(o=>o[0]===q.a)) erro('fórmula',q.q);
        const L=(t.exs||[]).concat(t.tipo==='simulado'?t.qs:[],t.tipo==='nivel'?t.qs.map(q=>({id:q.id+'r',c:q.r.c,s:q.r.s,q:q.r.q})):[]);
        for(const e of L){ nex++; if(ids[e.id]) erro('id repetido',e.id); ids[e.id]=1; if(e.tp&&!ctx.TOPICS.find(x=>x.id===e.tp)) erro('assunto',e.id,e.tp);
          e.c.forEach((c,k)=>{ const tx={}; if(c.par){ tx[e.id+'.'+k+'.0']=ac.n(c.par[0]); tx[e.id+'.'+k+'.1']=ac.n(c.par[1]); } else tx[e.id+'.'+k]=ac.n(c.v);
            ac.poe(a,tx); if(!ac.auCampoOk(e.id,c,k).ok) erro('gabarito recusado',e.id,k);
            for(const w in (c.e||{})){ const t2={}; if(c.par){ const z=w.split(';'); t2[e.id+'.'+k+'.0']=z[0].replace('.',','); t2[e.id+'.'+k+'.1']=z[1].replace('.',','); } else t2[e.id+'.'+k]=String(w).replace('.',','); ac.poe(a,t2); const r=ac.auCampoOk(e.id,c,k); if(r.ok||!r.dica) erro('erro comum sem explicação',e.id,w); }
            const alvo=c.par?'('+ac.n(c.par[0])+', '+ac.n(c.par[1])+')':String(c.v).replace('.',','); const passos=limpa(e.s.join(' ')).replace(/(\d)\.(?=\d{3})/g,'$1'); if(passos.indexOf(alvo.replace(/−/g,'-'))<0) erro('resolução não chega na resposta',e.id,alvo); });
        } } }
    const tot=a.blocos.reduce((k,b)=>k+b.min,0); console.log('aula',a.id,tot,'min,',nex,'questões, bad',ab); }
  for(const [t,v] of [['3.500',3500],['80.000 L',80000],['78,5',78.5],['376.8',376.8],['−3',-3],[' 2,5 ',2.5],['6.280',6280],['0.500',.5]]) if(ac.auN(t)!==v) erro('leitura',t,ac.auN(t));
  if(ab) process.exitCode=1;
}
