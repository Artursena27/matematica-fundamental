// Confere se SÓ os gabaritos mudaram. Uso, na raiz do repositório:
//   node verifica-gabarito.js [idDoAssunto ou prefixo] [commit de comparação, padrão origin/main]
const fs=require('fs'),vm=require('vm'),cp=require('child_process');
const alvo=process.argv[2]&&process.argv[2]!=='tudo'?process.argv[2]:'',base=process.argv[3]||'origin/main';
const git=a=>cp.execFileSync('git',a,{maxBuffer:1e9}).toString();
const lista=b=>b.match(/\[('core'[^\]]*)\]/)[1].replace(/'/g,'').split(',').map(x=>x.trim());
const sandbox=(build,ler)=>{const c={console};vm.createContext(c);vm.runInContext(lista(build).map(ler).join('\n')+'\nthis.G={T:TOPICS,lista,PT:PT_EX,H:typeof listaHorasBasicoNova==="function"?listaHorasBasicoNova:null};',c);return c.G;};
const A=sandbox(git(['show',base+':build.js']),f=>git(['show',base+':src/'+f+'.js'])),B=sandbox(fs.readFileSync('build.js','utf8'),f=>fs.readFileSync('src/'+f+'.js','utf8'));
const ruim=/NaN|undefined|Infinity|\[object|\bnull\b|\$\{|\\\(|\\frac|\*\*/,sem=h=>String(h).replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<[^>]+>/g,''),pal=s=>sem([].concat(s||[]).join(' ')).split(/\s+/).filter(Boolean).length;
let erros=0,avisos={};const erro=(...x)=>{if(erros++<30)console.log('ERRO',...x);};
// Compare apenas as resoluções, mesmo que a figura mude de passo.
function contaFiguras(passos){
  const html=[].concat(passos||[]).join(' ');
  return (html.match(/<svg\b[^>]*>[\s\S]*?<\/svg>|<img\b[^>]*>|<canvas\b[^>]*>[\s\S]*?<\/canvas>/gi)||[]).length;
}
function confereFiguras(antes,depois,...local){
  const a=contaFiguras(antes),b=contaFiguras(depois);
  if(b<a)erro(...local,'gabarito perdeu desenho: antes',a,'depois',b);
}
// contas simples "a × b = c" escritas nos passos
const memo=new Map();
const num=t=>t.replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.');
function conta(x){if(x.length>60)return null;if(memo.has(x))return memo.get(x);const k=x,v=conta0(x);memo.set(k,v);return v;}
function conta0(x){x=x.trim().replace(/[.;:]$/,'').replace(/\s*(cm|mm|km|dm|m|u|kg|g|mg|mL|L|°C|°F|°|%|h|min|s)[²³]?$/,'').replace(/^R\$\s*/,'').replace(/−/g,'-').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/²/g,'**2').replace(/³/g,'**3').replace(/\d[\d.]*(,\d+)?/g,num);
  if(!/^[-+*/().\d\s]+$/.test(x)||!/\d/.test(x)||/\d\s+\d/.test(x))return null;try{const v=Function('return('+x+')')();return isFinite(v)?v:null;}catch(e){return null;}}
function contas(id,p){const comResto=/sobra|resto|inteir/i.test(p);for(const tr of sem(String(p).replace(/<span class="fr">.*?<\/span><\/span>/g,'§').replace(/<sup>.*?<\/sup>/g,'§')).split(/→|;|:|≈|\. |, (?=[a-zà-ú])| e | ou |\?|“|”|\(≈/i)){const l=tr.split('=');for(let i=0;i<l.length-1;i++){
  if(/(cm|mm|km|dm|\bm|kg|\bg|mL|\bL|\bh|min)[²³]?\s*$/.test(l[i]))continue; /* conversão de unidade */
  if(tr.includes('%'))continue;const a=conta(l[i]),b=conta(l[i+1]);if(comResto&&a!==null&&Math.floor(a)===b)continue;if(a!==null&&b!==null&&/[-+*/×÷·−²³]/.test(l[i].trim().slice(1))&&Math.abs(a-b)>Math.max(.051,Math.abs(a)*.006)){(avisos[id]=avisos[id]||new Set()).add(tr.trim().slice(0,110));}}}}
const linhas=[];
for(const t of A.T){if(alvo&&!t.id.startsWith(alvo))continue;const u=B.T.find(x=>x.id===t.id);if(!u||u.nome!==t.nome||u.ano!==t.ano){erro('assunto sumiu ou mudou de nome/ano:',t.id);continue;}
  let n=0,w0=0,w1=0,min=1e9,max=0;const pares=[];for(let s=0;s<12;s++)pares.push([s,A.lista(t,s),B.lista(u,s)]);pares.push([4242,A.lista(t,4242),B.lista(u,4242)]);
  if(t.id==='5-horas-basico'&&A.H)for(const s of [-1,-2,-1000000,-1000001])pares.push([s,A.H(s),B.H(s)]);
  for(const [s,x,y] of pares){if(x.length!==y.length){erro(t.id,'lista',s,'tinha',x.length,'questões e ficou com',y.length);continue;}
    x.forEach((g,i)=>{const h=y[i];for(const k of ['q','a','o'])if(JSON.stringify(g[k])!==JSON.stringify(h[k])){erro(t.id,'lista',s,'questão',i+1,'mudou o campo',k,'|',sem(JSON.stringify(h[k])).slice(0,90));break;}
      confereFiguras(g.s,h.s,t.id,'lista',s,'questão',i+1);
      const novo=[].concat(h.s||[]);if(ruim.test(sem(novo.join(' '))))erro(t.id,'texto quebrado:',sem(novo.join(' ')).match(ruim)[0],'em',sem(novo.join(' ')).slice(0,120));
      if(sem(novo.join(' ')).length>2200)erro(t.id,'gabarito com mais de 2.200 caracteres na lista',s,'questão',i+1);
      if(s<6)novo.forEach(p=>contas(t.id,p));const b=pal(h.s);n++;w0+=pal(g.s);w1+=b;min=Math.min(min,b);max=Math.max(max,b);});}
  linhas.push({assunto:t.id,ano:t.ano,'palavras antes':Math.round(w0/n),'palavras depois':Math.round(w1/n),menor:min,maior:max});}
for(const k in A.PT){if(alvo&&!k.startsWith(alvo))continue;const x=A.PT[k],y=B.PT[k]||[];if(x.length!==y.length){erro(k,'número de questões mudou');continue;}let w0=0,w1=0,min=1e9,max=0;
  x.forEach((g,i)=>{if(JSON.stringify(g.slice(0,3))!==JSON.stringify(y[i].slice(0,3)))erro(k,'questão',i+1,'mudou enunciado, resposta ou erradas');
    confereFiguras(g[3],y[i][3],k,'questão',i+1);
    const b=pal(y[i][3]);w0+=pal(g[3]);w1+=b;min=Math.min(min,b);max=Math.max(max,b);if(ruim.test(sem([].concat(y[i][3]).join(' '))))erro(k,'texto quebrado na questão',i+1);});
  linhas.push({assunto:k,ano:'5º ano (PT)','palavras antes':Math.round(w0/x.length),'palavras depois':Math.round(w1/x.length),menor:min,maior:max});}
console.table(linhas);
for(const k in avisos)console.log('CONFIRA A CONTA',k,[...avisos[k]].slice(0,6));
console.log(erros?erros+' ERRO(S): não envie':'OK: só os gabaritos mudaram');process.exitCode=erros?1:0;
