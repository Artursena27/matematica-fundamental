/* ===== MATEMÁTICA — 5º ANO ===== */
function fd5(x,dp){return rnd(x,dp).toFixed(dp).replace('.',',');}
function topic5(id,nome,area,tags,teoria,gen){topic({id:id,nome:nome,ano:'5º ano',area:area,tags:'5º ano '+tags,teoria:teoria,gen:gen});}

/* 1. Números naturais até a centena de milhar */
topic5('5-numeros-naturais','Números naturais até a centena de milhar','Números','números naturais centena de milhar valor posicional arredondamento comparar',
`<h3>As casas do número</h3><p>Da direita para a esquerda: unidades, dezenas, centenas, unidades de milhar, dezenas de milhar e <b>centenas de milhar</b>. Cada casa vale 10 vezes a casa da direita.</p>
<div class="ex">Em <b>482.315</b>: o 4 vale 400.000, o 8 vale 80.000, o 2 vale 2.000, o 3 vale 300, o 1 vale 10 e o 5 vale 5.</div>
<h3>Comparar números</h3><p>Quem tem mais algarismos é maior. Com a mesma quantidade, compare da esquerda para a direita até achar um algarismo diferente.</p><div class="ex">352.810 &gt; 352.790, porque na casa das centenas 8 &gt; 7.</div>
<h3>Arredondar</h3><p>Olhe o algarismo logo à direita da casa pedida: de 0 a 4, mantém; de 5 a 9, sobe um.</p><div class="ex">Arredondar 247.650 para o milhar mais próximo: o algarismo das centenas é 6, então sobe → <b>248.000</b>.</div>`,
function(r,i){var a=r.i(100000,999999),b=r.i(100000,999999);if(a===b)b=a+r.i(10,500);
 var CASAS=['centenas de milhar','dezenas de milhar','unidades de milhar','centenas','dezenas','unidades'],VAL=[100000,10000,1000,100,10,1];
 var s=String(a),pos;do{pos=r.i(0,5);}while(s[pos]==='0');var dg=+s[pos];
 var marc=n(a).replace(/\d/g,function(ch,k){var idx=k>2?k-1:k;return idx===pos?'<b class="hl">'+ch+'</b>':ch;});
 return mix(i,[
 function(){return {q:'No número '+marc+', quanto vale o algarismo destacado?',a:n(dg*VAL[pos]),s:['O '+dg+' está na casa das '+CASAS[pos]+'.','Ele vale '+dg+' × '+n(VAL[pos])+' = '+n(dg*VAL[pos])+'.']};},
 function(){var p=s.split('').map(function(c,k){return +c*VAL[k];}).filter(function(x){return x;});return {q:'Que número é '+p.map(function(x){return n(x);}).join(' + ')+'?',a:n(a),s:['Coloque cada parte na sua casa. Onde não tem nada, escreva 0.','O número é '+n(a)+'.']};},
 function(){var M=Math.max(a,b);return {q:'Qual é o maior: '+n(a)+' ou '+n(b)+'?',a:n(M),s:['Os dois têm 6 algarismos: compare da esquerda para a direita.','O primeiro algarismo diferente decide: o maior é '+n(M)+'.']};},
 function(){var m=Math.round(a/1000)*1000,c=Math.floor(a/100)%10;return {q:'Arredonde '+n(a)+' para o milhar mais próximo.',a:n(m),s:['Olhe o algarismo das centenas: '+c+'.',c>=5?'Como é 5 ou mais, o milhar sobe: '+n(m)+'.':'Como é menor que 5, o milhar fica: '+n(m)+'.']};},
 function(){var m=Math.round(a/10000)*10000,c=Math.floor(a/1000)%10;return {q:'Arredonde '+n(a)+' para a dezena de milhar mais próxima.',a:n(m),s:['Olhe o algarismo das unidades de milhar: '+c+'.',c>=5?'Como é 5 ou mais, sobe: '+n(m)+'.':'Como é menor que 5, fica: '+n(m)+'.']};},
 function(){var k=r.p([10,100,1000]);return {q:'Qual número vem '+n(k)+' depois de '+n(a)+'?',a:n(a+k),s:['Some '+n(k)+': '+n(a)+' + '+n(k)+' = '+n(a+k)+'.']};}
 ]);});

/* 2. Números decimais: décimos, centésimos e milésimos */
topic5('5-decimais-leitura','Números decimais: décimos, centésimos e milésimos','Números','decimal vírgula décimos centésimos milésimos fração decimal comparar',
`<h3>Depois da vírgula</h3><p>A vírgula separa a parte inteira dos pedaços. Depois dela vêm os <b>décimos</b> (1 inteiro em 10 partes), os <b>centésimos</b> (100 partes) e os <b>milésimos</b> (1000 partes).</p>
<div class="ex">3,475 = 3 inteiros, 4 décimos, 7 centésimos e 5 milésimos.<br>0,7 = {7/10} &nbsp; 0,25 = {25/100} &nbsp; 0,008 = {8/1000}</div>
<h3>Fração decimal ↔ número decimal</h3><p>Denominador 10 → 1 casa depois da vírgula; 100 → 2 casas; 1000 → 3 casas.</p><div class="ex">{36/100} = 0,36 &nbsp; {125/1000} = 0,125</div>
<h3>Comparar decimais</h3><p>Compare primeiro a parte inteira. Se for igual, iguale as casas com zeros e compare.</p><div class="ex">0,5 ou 0,45? → 0,50 e 0,45 → <b>0,5 é maior</b>. Número de algarismos depois da vírgula não decide nada!</div>`,
function(r,i){var NOM=['décimos','centésimos','milésimos'];
 return mix(i,[
 function(){var x=r.i(1001,9999),dp=3,str=fd5(x/1000,3),k;do{k=r.i(0,2);}while(str[2+k]==='0');var dg=+str[2+k];var marc=str.slice(0,2+k)+'<b class="hl">'+dg+'</b>'+str.slice(3+k);return {q:'No número '+marc+', quanto vale o algarismo destacado?',a:fd5(dg/Math.pow(10,k+1),k+1)+' ('+dg+' '+NOM[k]+')',s:['Depois da vírgula: décimos, centésimos, milésimos.','O '+dg+' está na casa dos '+NOM[k]+': vale '+fd5(dg/Math.pow(10,k+1),k+1)+'.']};},
 function(){var d=r.p([10,100,1000]),dp=String(d).length-1,a;do{a=r.i(1,d*3);}while(a%10===0);return {q:'Escreva '+F(a,d)+' na forma decimal.',a:fd5(a/d,dp),s:['O denominador '+d+' tem '+dp+' zero(s): o número fica com '+dp+' casa(s) depois da vírgula.',F(a,d)+' = '+fd5(a/d,dp)+'.']};},
 function(){var dp=r.i(1,3),d=Math.pow(10,dp),a;do{a=r.i(1,d-1);}while(a%10===0);return {q:'Escreva '+fd5(a/d,dp)+' como fração decimal.',a:F(a,d),s:['Há '+dp+' casa(s) depois da vírgula: denominador '+d+'.','Sem a vírgula, o número de cima é '+a+': '+F(a,d)+'.']};},
 function(){var t=r.i(1,9),h=r.i(10,99);while(h%10===0||Math.floor(h/10)===t)h=r.i(10,99);var A=t/10,B=h/100,M=A>B?fd5(A,1):fd5(B,2);return {q:'Qual é o maior: '+fd5(A,1)+' ou '+fd5(B,2)+'?',a:M,s:['Iguale as casas: '+fd5(A,2)+' e '+fd5(B,2)+'.','Compare '+Math.round(A*100)+' centésimos com '+h+' centésimos: o maior é '+M+'.']};},
 function(){var a=r.i(1,9),b=r.i(1,9),c=r.i(1,9);return {q:'Que número tem '+a+' inteiros, '+b+' décimos e '+c+' centésimos?',a:fd5(a+b/10+c/100,2),s:['Inteiros antes da vírgula; depois, décimos e centésimos.','Fica '+fd5(a+b/10+c/100,2)+'.']};},
 function(){var x=r.i(11,99)/10;return {q:'Quantos décimos há em '+fd5(x,1)+'?',a:String(Math.round(x*10))+' décimos',s:['Cada inteiro tem 10 décimos.',fd5(x,1)+' = '+Math.round(x*10)+' décimos (tire a vírgula).']};}
 ]);});

/* 3. Multiplicação e divisão com números naturais */
topic5('5-multiplicacao-divisao','Multiplicação e divisão com números naturais','Números','multiplicação por dois algarismos divisão por dois algarismos resto problemas',
`<h3>Multiplicação por dois algarismos</h3><div class="ex"><b>Exemplo:</b> 243 × 15<ol><li>243 × 5 = 1.215</li><li>243 × 10 = 2.430</li><li>Some: 1.215 + 2.430 = <b>3.645</b></li></ol></div>
<h3>Divisão</h3><p>Divida da esquerda para a direita: quantas vezes o divisor cabe? Multiplique, subtraia e baixe o próximo algarismo.</p><div class="ex">864 ÷ 4 = 216, porque 216 × 4 = 864. Sempre confira com a multiplicação!</div>
<h3>Divisão com resto</h3><div class="ex">47 ÷ 6 = 7 e sobra 5 (6 × 7 = 42; 47 − 42 = 5). O resto é sempre <b>menor</b> que o divisor.</div>
<h3>Problemas</h3><p>“Quantos ônibus são necessários?” → se sobrar gente, precisa de <b>mais um</b>.</p>`,
function(r,i){return mix(i,[
 function(){var a=r.i(12,999),b=r.i(11,99);return {q:'Calcule: '+n(a)+' × '+b,a:n(a*b),s:[n(a)+' × '+(b%10)+' = '+n(a*(b%10))+'.',n(a)+' × '+(b-b%10)+' = '+n(a*(b-b%10))+'.','Some: '+n(a*b)+'.']};},
 function(){var d=r.i(2,9),q=r.i(102,999);return {q:'Calcule: '+n(q*d)+' ÷ '+d,a:n(q),s:['Divida casa por casa, da esquerda para a direita.','Confira: '+n(q)+' × '+d+' = '+n(q*d)+'.']};},
 function(){var d=r.i(11,25),q=r.i(6,45);return {q:'Calcule: '+n(q*d)+' ÷ '+d,a:n(q),s:['Estime: quantas vezes '+d+' cabe em '+n(q*d)+'?','Confira: '+q+' × '+d+' = '+n(q*d)+'.']};},
 function(){var d=r.i(3,9),q=r.i(12,99),rs=r.i(1,d-1),D=q*d+rs;return {q:'Calcule '+D+' ÷ '+d+'. Qual é o quociente e o resto?',a:'quociente '+q+' e resto '+rs,s:[d+' × '+q+' = '+(q*d)+'.',D+' − '+(q*d)+' = '+rs+' (menor que '+d+').']};},
 function(){var cx=r.i(12,48),un=r.i(12,36);return {q:'Uma escola comprou '+cx+' caixas com '+un+' lápis cada. Quantos lápis ao todo?',a:n(cx*un)+' lápis',s:['Caixas iguais → multiplicação.',cx+' × '+un+' = '+n(cx*un)+'.']};},
 function(){var lug=r.p([40,44,45,48,50]),al=r.i(lug*2+1,lug*6-1);if(al%lug===0)al++;var o=Math.ceil(al/lug);return {q:al+' alunos vão a um passeio em ônibus de '+lug+' lugares. Quantos ônibus são necessários?',a:o+' ônibus',s:[al+' ÷ '+lug+' = '+Math.floor(al/lug)+' e sobram '+(al%lug)+' alunos.','Quem sobrou precisa de mais um ônibus: '+o+'.']};},
 function(){var g=r.i(3,9),t=g*r.i(12,40);return {q:'R$ '+t+',00 foram divididos igualmente entre '+g+' pessoas. Quanto cada uma recebeu?',a:money(t/g),s:['Repartir igualmente → divisão.',t+' ÷ '+g+' = '+(t/g)+'.']};}
 ]);});

/* 4. Frações */
topic5('5-fracoes','Frações: equivalência, comparação e fração de quantidade','Números','frações equivalentes comparar simplificar fração de quantidade número misto somar frações',
`<h3>Frações equivalentes</h3><p>Multiplicando (ou dividindo) em cima e embaixo pelo mesmo número, a fração continua a mesma quantidade.</p><div class="ex">{1/2} = {2/4} = {3/6} = {4/8}. &nbsp; Simplificar: {6/9} = {2/3} (÷3 nos dois).</div>
<h3>Comparar frações</h3><ul><li>Mesmo denominador: maior numerador ganha. {5/8} &gt; {3/8}.</li><li>Mesmo numerador: menor denominador ganha (pedaços maiores). {1/3} &gt; {1/5}.</li></ul>
<h3>Fração de uma quantidade</h3><div class="ex">{3/4} de 20 → 20 ÷ 4 = 5 (um quarto) → 5 × 3 = <b>15</b>.</div>
<h3>Somar com o mesmo denominador</h3><div class="ex">{2/7} + {3/7} = {5/7}: soma em cima, conserva embaixo.</div>
<h3>Fração maior que um inteiro</h3><div class="ex">{7/3} = 2 inteiros e {1/3}, porque 7 ÷ 3 = 2 e sobra 1.</div>`,
function(r,i){return mix(i,[
 function(){var b=r.i(2,9),a=r.i(1,b-1),k=r.i(2,8);return {q:'Complete para ficar equivalente: '+F(a,b)+' = '+F('?',b*k),a:String(a*k),s:['Embaixo, '+b+' virou '+(b*k)+': multiplicou por '+k+'.','Em cima também: '+a+' × '+k+' = '+(a*k)+'.']};},
 function(){var b=r.p([2,3,4,5,6,8,10]),a=r.i(1,b-1),k=r.i(2,9),Nq=b*k;return {q:'Quanto é '+F(a,b)+' de '+Nq+'?',a:String(a*k),s:[Nq+' ÷ '+b+' = '+k+' (uma parte).',k+' × '+a+' = '+(a*k)+'.']};},
 function(){var d=r.i(5,12),a=r.i(1,d-1),b;do{b=r.i(1,d-1);}while(b===a);return {q:'Qual é a maior fração: '+F(a,d)+' ou '+F(b,d)+'?',a:F(Math.max(a,b),d),s:['Mesmo denominador: pedaços do mesmo tamanho.','Ganha quem tem mais pedaços: '+F(Math.max(a,b),d)+'.']};},
 function(){var a=r.i(1,4),d1=r.i(a+1,9),d2;do{d2=r.i(a+1,12);}while(d2===d1);return {q:'Qual é a maior fração: '+F(a,d1)+' ou '+F(a,d2)+'?',a:F(a,Math.min(d1,d2)),s:['Mesmo numerador: compare o tamanho dos pedaços.','Denominador menor = pedaços maiores: '+F(a,Math.min(d1,d2))+'.']};},
 function(){var d=r.p([2,3,4,5,6]),k=r.i(2,6),a;do{a=r.i(1,d-1);}while(gcd(a,d)!==1);return {q:'Simplifique: '+F(a*k,d*k),a:F(a,d),s:['Divida em cima e embaixo por '+k+'.',F(a*k,d*k)+' = '+F(a,d)+'.']};},
 function(){var d=r.i(5,15),a=r.i(1,d-2),b=r.i(1,d-1-a);return {q:'Calcule: '+F(a,d)+' + '+F(b,d),a:F(a+b,d),s:['Mesmo denominador: conserve o '+d+'.','Some em cima: '+a+' + '+b+' = '+(a+b)+' → '+F(a+b,d)+'.']};},
 function(){var d=r.i(2,6),q=r.i(1,4),rs=r.i(1,d-1);return {q:'Escreva '+F(q*d+rs,d)+' como inteiros e fração.',a:q+' inteiro'+(q>1?'s':'')+' e '+F(rs,d),s:[(q*d+rs)+' ÷ '+d+' = '+q+' e sobra '+rs+'.','São '+q+' inteiro(s) e '+F(rs,d)+'.']};}
 ]);});

/* 5. Operações com decimais */
topic5('5-decimais-operacoes','Números decimais: somar, subtrair, multiplicar e dividir','Números','decimais vírgula adição subtração multiplicação divisão com vírgula dinheiro',
`<h3>Somar e subtrair</h3><p><b>Vírgula embaixo de vírgula</b>. Complete com zeros para as casas ficarem iguais.</p><div class="ex">&nbsp;12,50<br>+ 3,75<br>= 16,25 &nbsp;&nbsp; 10 − 3,47 → 10,00 − 3,47 = <b>6,53</b></div>
<h3>Multiplicar</h3><ol><li>Multiplique como se não houvesse vírgula.</li><li>Conte as casas depois da vírgula dos <b>dois</b> números e some.</li><li>O resultado fica com essa quantidade de casas.</li></ol><div class="ex">2,4 × 1,35 → 24 × 135 = 3240 → 1 + 2 = 3 casas → <b>3,240</b> = 3,24</div>
<h3>× e ÷ por 10, 100 e 1000</h3><div class="ex">× → a vírgula anda para a <b>direita</b>: 3,57 × 100 = 357.<br>÷ → anda para a <b>esquerda</b>: 3,57 ÷ 100 = 0,0357.</div>
<h3>Dividir por um número inteiro</h3><div class="ex">9,6 ÷ 4: divida normalmente e, quando passar pela vírgula, coloque a vírgula no resultado → <b>2,4</b>.</div>
<h3>Divisão que não fecha</h3><div class="ex">7 ÷ 4 = 1 e sobra 3 → coloque vírgula e um zero: 30 ÷ 4 = 7 e sobra 2 → 20 ÷ 4 = 5 → <b>1,75</b>.</div>
<h3>Dividir por um decimal</h3><ol><li>Iguale as casas dos dois números.</li><li>Tire as vírgulas (multiplicando os dois por 10, 100…).</li><li>Divida normalmente.</li></ol><div class="ex">7,5 ÷ 0,25 → 7,50 ÷ 0,25 → 750 ÷ 25 = <b>30</b></div>`,
function(r,i){return mix(i,[
 function(){var a=r.i(101,9999),b=r.i(11,999);if(a%10===0)a++;if(b%10===0)b++;a/=100;b/=10;return {q:'Calcule: '+fd5(a,2)+' + '+fd5(b,1),a:n(a+b,2),s:['Iguale as casas: '+fd5(a,2)+' + '+fd5(b,2)+'.','Vírgula embaixo de vírgula: '+n(a+b,2)+'.']};},
 function(){var t=r.p([5,10,20,50]),b=r.i(101,t*100-1)/100;return {q:'Calcule: '+t+' − '+fd5(b,2),a:n(t-b,2),s:['Escreva '+t+' como '+t+',00.',t+',00 − '+fd5(b,2)+' = '+n(t-b,2)+'.']};},
 function(){var a=r.i(101,999)/100,k=r.i(2,9);return {q:'Calcule: '+fd5(a,2)+' × '+k,a:n(a*k,2),s:['Sem vírgula: '+Math.round(a*100)+' × '+k+' = '+Math.round(a*100)*k+'.','2 casas decimais: '+fd5(a*k,2)+(fd5(a*k,2)!==n(a*k,2)?' = '+n(a*k,2):'')+'.']};},
 function(){var A=r.i(11,99),B=r.i(101,999);if(A%10===0)A++;if(B%10===0)B++;var P=A*B;return {q:'Calcule: '+fd5(A/10,1)+' × '+fd5(B/100,2),a:n(P/1000,3),s:['Sem vírgula: '+A+' × '+B+' = '+P+'.','Casas: 1 + 2 = 3.','Resultado: '+fd5(P/1000,3)+(fd5(P/1000,3)!==n(P/1000,3)?' = '+n(P/1000,3):'')+'.']};},
 function(){var x=r.i(1,9999)/1000,k=r.p([10,100,1000]),m=r.f()<0.5,c=String(k).length-1;return {q:'Calcule: '+n(x)+(m?' × ':' ÷ ')+n(k),a:n(m?x*k:x/k,7),s:['A vírgula anda '+c+' casa'+(c>1?'s':'')+' para a '+(m?'direita':'esquerda')+'.','Resultado: '+n(m?x*k:x/k,7)+'.']};},
 function(){var d=r.i(2,9),q=r.i(11,999)/100;if(Math.round(q*100)%10===0)q+=0.01;q=rnd(q,2);var D=rnd(q*d,2);return {q:'Calcule: '+n(D)+' ÷ '+d,a:n(q),s:['Divida normalmente; ao passar pela vírgula, coloque a vírgula no resultado.','Confira: '+n(q)+' × '+d+' = '+n(D)+'.']};},
 function(){var d=r.p([2,4,5,8]),a;do{a=r.i(d+1,9*d);}while(a%d===0);return {q:'Calcule: '+a+' ÷ '+d+' (continue depois da vírgula)',a:n(a/d),s:[a+' ÷ '+d+' = '+Math.floor(a/d)+' e sobra '+(a%d)+'.','Coloque a vírgula e acrescente zeros ao resto até a conta fechar: '+n(a/d)+'.']};},
 function(){var B=r.p([0.5,0.2,0.25,0.4,0.05,0.1]),q=r.i(2,60),A=rnd(q*B,2),f=B<0.1||B===0.25?100:10;return {q:'Calcule: '+n(A)+' ÷ '+n(B),a:String(q),s:['Multiplique os dois por '+f+' para tirar a vírgula do divisor: '+n(A*f)+' ÷ '+n(B*f)+'.','Divida: '+q+'.']};},
 function(){var item=r.p(['cadernos','canetas','sucos','pães de queijo','picolés']),k=r.i(2,6),p=r.i(105,995)/100;if(Math.round(p*100)%5)p=Math.round(p*20)/20;return {q:'Comprei '+k+' '+item+' de '+money(p)+' cada. Quanto gastei?',a:money(p*k),s:['Preços iguais → multiplicação.',money(p)+' × '+k+' = '+money(p*k)+'.']};},
 function(){var g=r.i(2,5),ea=r.i(150,2000)/100,pt=rnd(ea*g,2);return {q:'Uma conta de '+money(pt)+' foi dividida igualmente entre '+g+' amigos. Quanto cada um pagou?',a:money(ea),s:['Repartir igualmente → divisão.',money(pt)+' ÷ '+g+' = '+money(ea)+'.']};}
 ]);});

/* 5b. Multiplicação e divisão com vírgula */
function casas5(x){var s=n(x,6);var k=s.indexOf(',');return k<0?0:s.length-k-1;}
topic5('5-mult-div-virgula','Multiplicação e divisão com vírgula','Números','multiplicação com vírgula divisão com vírgula decimais casas decimais vezes 10 100 1000 dinheiro problemas',
`<h3>Multiplicar com vírgula</h3><ol><li>Faça a conta <b>sem a vírgula</b>, como se fossem números inteiros.</li><li>Conte quantas casas há depois da vírgula nos <b>dois</b> números e some.</li><li>Coloque a vírgula no resultado com essa quantidade de casas, contando da direita para a esquerda.</li></ol>
<div class="ex"><b>3,4 × 6</b> → 34 × 6 = 204 → 1 casa → <b>20,4</b><br><b>1,25 × 3</b> → 125 × 3 = 375 → 2 casas → <b>3,75</b><br><b>0,3 × 0,2</b> → 3 × 2 = 6 → 1 + 1 = 2 casas → 0,06 (faltou algarismo? complete com zero à esquerda)</div>
<h3>Vezes 10, 100 e 1000</h3><p>A vírgula anda para a <b>direita</b>: uma casa para cada zero.</p><div class="ex">2,345 × 10 = 23,45 &nbsp; 2,345 × 100 = 234,5 &nbsp; 2,345 × 1000 = 2345<br>0,7 × 100 = 70 (faltou casa? complete com zero)</div>
<h3>Dividido por 10, 100 e 1000</h3><p>A vírgula anda para a <b>esquerda</b>: uma casa para cada zero.</p><div class="ex">45,6 ÷ 10 = 4,56 &nbsp; 45,6 ÷ 100 = 0,456 &nbsp; 3 ÷ 1000 = 0,003</div>
<h3>Dividir um decimal por um número inteiro</h3><p>Divida normalmente. Na hora em que passar pela vírgula do dividendo, coloque a vírgula no quociente.</p><div class="ex"><b>8,4 ÷ 4</b> → 8 ÷ 4 = 2, põe a vírgula → 4 ÷ 4 = 1 → <b>2,1</b>. Confira: 2,1 × 4 = 8,4 ✓</div>
<h3>Quando a divisão não fecha</h3><p>Sobrou resto? Coloque a vírgula no quociente, acrescente um zero ao resto e continue dividindo.</p><div class="ex"><b>7 ÷ 4</b> → 1 e sobra 3 → vírgula → 30 ÷ 4 = 7 e sobra 2 → 20 ÷ 4 = 5 → <b>1,75</b></div>
<h3>Dividir por um número com vírgula</h3><p>Não se divide com vírgula no divisor. Multiplique os <b>dois</b> números por 10, 100… até o divisor ficar inteiro. O resultado não muda.</p><div class="ex"><b>4,5 ÷ 0,5</b> → × 10 nos dois → 45 ÷ 5 = <b>9</b><br><b>3 ÷ 0,25</b> → × 100 nos dois → 300 ÷ 25 = <b>12</b></div>
<h3>Dica de ouro</h3><p>Antes de responder, <b>estime</b>: 3,4 × 6 fica perto de 3 × 6 = 18, então 20,4 faz sentido e 2,04 não.</p>`,
function(r,i){return mix(i,[
 function(){var A;do{A=r.i(11,99);}while(A%10===0);var k=r.i(2,9),P=A*k;return {q:'Calcule: '+fd5(A/10,1)+' × '+k,a:n(P/10,1),s:['Sem vírgula: '+A+' × '+k+' = '+P+'.','O '+fd5(A/10,1)+' tem 1 casa depois da vírgula: o resultado também.','Resposta: '+fd5(P/10,1)+(fd5(P/10,1)!==n(P/10,1)?' = '+n(P/10,1):'')+'.']};},
 function(){var A;do{A=r.i(101,999);}while(A%10===0);var k=r.i(2,9),P=A*k;return {q:'Calcule: '+fd5(A/100,2)+' × '+k,a:n(P/100,2),s:['Sem vírgula: '+A+' × '+k+' = '+P+'.','O '+fd5(A/100,2)+' tem 2 casas depois da vírgula: o resultado também.','Resposta: '+fd5(P/100,2)+(fd5(P/100,2)!==n(P/100,2)?' = '+n(P/100,2):'')+'.']};},
 function(){var A,B;do{A=r.i(2,49);}while(A%10===0);do{B=r.i(2,9);}while(B%10===0);var P=A*B,da=A>9?1:r.p([1,1,2]),db=1,c=da+db,x=A/Math.pow(10,da),y=B/10;return {q:'Calcule: '+fd5(x,da)+' × '+fd5(y,db),a:n(P/Math.pow(10,c),c),s:['Sem vírgula: '+A+' × '+B+' = '+P+'.','Casas: '+da+' + '+db+' = '+c+'.','Coloque a vírgula '+c+' casas a partir da direita (complete com zeros se faltar): '+fd5(P/Math.pow(10,c),c)+(fd5(P/Math.pow(10,c),c)!==n(P/Math.pow(10,c),c)?' = '+n(P/Math.pow(10,c),c):'')+'.']};},
 function(){var x=rnd(r.i(1,9999)/r.p([10,100,1000]),3),k=r.p([10,100,1000]),c=String(k).length-1;return {q:'Calcule: '+n(x)+' × '+n(k),a:n(x*k,6),s:['Vezes '+n(k)+': a vírgula anda '+c+' casa'+(c>1?'s':'')+' para a direita.','Resposta: '+n(x*k,6)+'.']};},
 function(){var x=rnd(r.i(1,9999)/r.p([1,10,100]),2),k=r.p([10,100,1000]),c=String(k).length-1;return {q:'Calcule: '+n(x)+' ÷ '+n(k),a:n(x/k,7),s:['Dividido por '+n(k)+': a vírgula anda '+c+' casa'+(c>1?'s':'')+' para a esquerda (complete com zeros se faltar).','Resposta: '+n(x/k,7)+'.']};},
 function(){var d=r.i(2,9),q,D;do{q=r.i(11,99)/10;D=rnd(q*d,1);}while(Math.round(q*10)%10===0);return {q:'Calcule: '+n(D)+' ÷ '+d,a:n(q),s:['Divida normalmente; ao passar pela vírgula do '+n(D)+', coloque a vírgula no resultado.','Confira: '+n(q)+' × '+d+' = '+n(D)+'.']};},
 function(){var d=r.i(2,6),q,D;do{q=r.i(101,999)/100;D=rnd(q*d,2);}while(Math.round(q*100)%10===0);return {q:'Calcule: '+n(D)+' ÷ '+d,a:n(q),s:['Divida normalmente; ao passar pela vírgula do '+n(D)+', coloque a vírgula no resultado.','Confira: '+n(q)+' × '+d+' = '+n(D)+'.']};},
 function(){var d=r.p([2,4,5,8]),a;do{a=r.i(d+1,12*d);}while(a%d===0);return {q:'Calcule: '+a+' ÷ '+d+' (continue depois da vírgula até a conta fechar)',a:n(a/d),s:[a+' ÷ '+d+' = '+Math.floor(a/d)+' e sobra '+(a%d)+'.','Coloque a vírgula no resultado e acrescente um zero ao resto; continue até não sobrar nada.','Resposta: '+n(a/d)+'.']};},
 function(){var B=r.p([0.5,0.2,0.4,0.25,0.05,0.1,1.5,2.5,1.2]),q=r.i(2,40),A=rnd(q*B,2),f=casas5(B)===2?100:10;return {q:'Calcule: '+n(A)+' ÷ '+n(B),a:String(q),s:['O divisor tem vírgula: multiplique os dois por '+f+'.',n(A)+' ÷ '+n(B)+' → '+n(A*f)+' ÷ '+n(B*f)+'.','Divida: '+q+'.']};},
 function(){var it=r.p([['caderno','cadernos'],['caneta','canetas'],['suco','sucos'],['pão de queijo','pães de queijo'],['picolé','picolés'],['coxinha','coxinhas']]),k=r.i(2,9),p=r.i(21,199)*5/100;return {q:'Cada '+it[0]+' custa '+money(p)+'. Quanto custam '+k+' '+it[1]+'?',a:money(p*k),s:['Preços iguais → multiplicação.',money(p)+' × '+k+' = '+money(p*k)+'.']};},
 function(){var g=r.i(2,6),ea=r.i(150,3000)/100,pt=rnd(ea*g,2);return {q:'Uma conta de '+money(pt)+' foi dividida igualmente entre '+g+' amigos. Quanto cada um pagou?',a:money(ea),s:['Repartir igualmente → divisão.',money(pt)+' ÷ '+g+' = '+money(ea)+'.','Confira: '+money(ea)+' × '+g+' = '+money(pt)+'.']};},
 function(){var p=r.i(2,6),t,c;do{c=r.i(3,15)/10;t=rnd(c*p,1);}while(Math.round(c*10)%10===0);return {q:'Uma fita de '+n(t)+' m foi cortada em '+p+' pedaços iguais. Quanto mede cada pedaço?',a:n(c)+' m',s:['Cortar em partes iguais → divisão.',n(t)+' ÷ '+p+' = '+n(c)+' m.']};},
 function(){var l=r.i(11,59)/10,k=r.i(3,8);if(Math.round(l*10)%10===0)l+=0.1;l=rnd(l,1);return {q:'Joana corre '+n(l)+' km por dia. Quantos quilômetros ela corre em '+k+' dias?',a:n(l*k,1)+' km',s:['Mesma distância todo dia → multiplicação.',n(l)+' × '+k+' = '+n(l*k,1)+' km.']};},
 function(){var pk=r.p([0.5,1.5,2.5,0.25]),kk=r.i(2,8),preco=r.i(4,12);return {q:'O quilo do tomate custa '+money(preco)+'. Quanto pago por '+n(pk*kk)+' kg?',a:money(preco*pk*kk),s:['Preço do quilo × quantidade de quilos.',money(preco)+' × '+n(pk*kk)+' = '+money(preco*pk*kk)+'.']};}
 ]);});

/* 6. Porcentagem */
topic5('5-porcentagem','Porcentagem: 10%, 25%, 50%, 75% e 100%','Números','porcentagem por cento desconto metade quarto',
`<h3>O que é</h3><p><b>%</b> quer dizer “de cada 100”. 30% = 30 de cada 100 = {30/100}.</p>
<h3>Atalhos</h3><ul><li><b>100%</b> = tudo.</li><li><b>50%</b> = metade (÷ 2).</li><li><b>25%</b> = um quarto (÷ 4).</li><li><b>75%</b> = três quartos (÷ 4, depois × 3).</li><li><b>10%</b> = ÷ 10. Daí: 20% = 2 × 10%, 30% = 3 × 10%…</li></ul>
<h3>Desconto</h3><div class="ex">Tênis de R$ 120 com 25% de desconto: 25% de 120 = 30 → paga 120 − 30 = <b>R$ 90</b>.</div>`,
function(r,i){return mix(i,[
 function(){var N=r.i(2,90)*10;return {q:'Quanto é 10% de '+N+'?',a:n(N/10),s:['10% = dividir por 10.',N+' ÷ 10 = '+n(N/10)+'.']};},
 function(){var N=r.i(2,60)*4;return {q:'Quanto é 25% de '+N+'?',a:n(N/4),s:['25% = um quarto: divida por 4.',N+' ÷ 4 = '+n(N/4)+'.']};},
 function(){var N=r.i(2,99)*2;return {q:'Quanto é 50% de '+N+'?',a:n(N/2),s:['50% = metade.',N+' ÷ 2 = '+n(N/2)+'.']};},
 function(){var N=r.i(2,50)*4;return {q:'Quanto é 75% de '+N+'?',a:n(N*3/4),s:['25% de '+N+' = '+N/4+'.','75% = 3 × 25% = '+n(N*3/4)+'.']};},
 function(){var k=r.p([2,3,4,6,7]),N=r.i(2,40)*10;return {q:'Quanto é '+k*10+'% de '+N+'?',a:n(N*k/10),s:['10% de '+N+' = '+n(N/10)+'.',k*10+'% = '+k+' × 10% = '+n(N*k/10)+'.']};},
 function(){var pc=r.p([10,25,50]),P=r.i(3,40)*20;var dsc=P*pc/100;return {q:'Uma mochila custa '+money(P)+' e está com '+pc+'% de desconto. Quanto vou pagar?',a:money(P-dsc),s:[pc+'% de '+P+' = '+n(dsc)+'.','Preço − desconto: '+P+' − '+n(dsc)+' = '+money(P-dsc)+'.']};},
 function(){var T=r.p([20,40,60,80,100,200]),pc=r.p([25,50,75,10]),k=T*pc/100;return {q:'Numa turma de '+T+' alunos, '+k+' gostam de futebol. Que porcentagem é essa?',a:pc+'%',s:[k+' de '+T+' = '+F(k,T)+'.',pc===50?'É a metade: 50%.':pc===25?'É um quarto: 25%.':pc===75?'São três quartos: 75%.':'É a décima parte: 10%.']};}
 ]);});

/* 7. Proporcionalidade e igualdade */
topic5('5-proporcionalidade','Proporcionalidade, igualdade e partilha','Álgebra','proporção receita dobro triplo igualdade valor desconhecido partilha partes desiguais',
`<h3>Proporcionalidade</h3><p>Se uma quantidade dobra, a outra também dobra; se triplica, a outra triplica.</p><div class="ex">2 xícaras de farinha para 4 pessoas → para 12 pessoas (3 vezes mais) → 2 × 3 = <b>6 xícaras</b>.</div>
<h3>Igualdade</h3><p>O sinal = é uma balança equilibrada. Para achar o valor que falta, use a operação contrária.</p><div class="ex">? + 15 = 40 → 40 − 15 = <b>25</b>. &nbsp; 3 × ? = 27 → 27 ÷ 3 = <b>9</b>.</div>
<h3>Partilha em partes diferentes</h3><div class="ex">Dividir 30 balas entre Ana e Bia, e Ana fica com o dobro: Ana = 2 partes, Bia = 1 parte → 3 partes. 30 ÷ 3 = 10 → Bia 10, Ana <b>20</b>.</div>`,
function(r,i){return mix(i,[
 function(){var p=r.p([2,3,4,5]),x=r.i(1,6),k=r.i(2,5);return {q:'Uma receita usa '+x+' ovo'+(x>1?'s':'')+' para '+p+' pessoas. Quantos ovos para '+p*k+' pessoas?',a:(x*k)+' ovos',s:[p*k+' pessoas é '+k+' vezes '+p+'.','Ovos também × '+k+': '+x+' × '+k+' = '+(x*k)+'.']};},
 function(){var q=r.i(2,5),pr=r.i(3,15),k=r.i(2,4);return {q:q+' canetas custam '+money(pr*q)+'. Quanto custam '+q*k+' canetas?',a:money(pr*q*k),s:['A quantidade foi multiplicada por '+k+'.','O preço também: '+money(pr*q)+' × '+k+' = '+money(pr*q*k)+'.']};},
 function(){var a=r.i(5,60),b=r.i(10,90);return {q:'Qual número completa? ___ + '+a+' = '+(a+b),a:String(b),s:['Use a operação contrária: '+(a+b)+' − '+a+'.','= '+b+'.']};},
 function(){var a=r.i(2,9),b=r.i(2,12);return {q:'Qual número completa? '+a+' × ___ = '+a*b,a:String(b),s:['Operação contrária: '+(a*b)+' ÷ '+a+'.','= '+b+'.']};},
 function(){var a=r.i(10,40),b=r.i(10,40),c;do{c=r.i(10,50);}while(c>=a+b);return {q:'Complete a igualdade: '+a+' + '+b+' = '+c+' + ___',a:String(a+b-c),s:['Lado esquerdo: '+a+' + '+b+' = '+(a+b)+'.','O outro lado precisa dar '+(a+b)+': '+(a+b)+' − '+c+' = '+(a+b-c)+'.']};},
 function(){var m=r.p([2,3,4]),u=r.i(3,15),T=u*(m+1),nm=r.p([['Ana','Bia'],['Caio','Davi'],['Lia','Rui']]),pal=m===2?'o dobro':m===3?'o triplo':'4 vezes mais';return {q:'Dividir '+T+' figurinhas entre '+nm[0]+' e '+nm[1]+', de modo que '+nm[0]+' fique com '+pal+' de '+nm[1]+'. Quanto fica com '+nm[0]+'?',a:(u*m)+' figurinhas',s:[nm[0]+' = '+m+' partes, '+nm[1]+' = 1 parte: '+(m+1)+' partes.',T+' ÷ '+(m+1)+' = '+u+' (1 parte).',nm[0]+': '+m+' × '+u+' = '+(u*m)+'.']};}
 ]);});

/* 8. Geometria */
var SOL5=[['cubo',6,8,12],['paralelepípedo',6,8,12],['prisma de base triangular',5,6,9],['prisma de base pentagonal',7,10,15],['prisma de base hexagonal',8,12,18],['pirâmide de base quadrada',5,5,8],['pirâmide de base triangular',4,4,6],['pirâmide de base hexagonal',7,7,12]];
var POL5=[[3,'triângulo'],[4,'quadrilátero'],[5,'pentágono'],[6,'hexágono'],[7,'heptágono'],[8,'octógono'],[9,'eneágono'],[10,'decágono']];
topic5('5-geometria','Polígonos, sólidos geométricos, ângulos e ampliação','Geometria','polígonos lados vértices sólidos faces arestas prisma pirâmide ângulo reto agudo obtuso ampliação redução',
`<h3>Polígonos</h3><p>Figura plana fechada, feita só de segmentos de reta. O nome vem do número de lados: triângulo (3), quadrilátero (4), pentágono (5), hexágono (6), heptágono (7), octógono (8), eneágono (9), decágono (10).</p>
<h3>Sólidos geométricos</h3><p><b>Faces</b> são as “paredes”, <b>arestas</b> são as “quinas” (onde duas faces se encontram) e <b>vértices</b> são as “pontas”.</p><div class="ex">Cubo: 6 faces, 12 arestas, 8 vértices. Pirâmide de base quadrada: 5 faces, 8 arestas, 5 vértices.</div>
<h3>Ângulos</h3><ul><li><b>Reto</b>: 90° (canto de folha), 1/4 de volta.</li><li><b>Agudo</b>: menor que 90°.</li><li><b>Obtuso</b>: entre 90° e 180°.</li><li>Meia volta = 180°; volta inteira = 360°.</li></ul>
<h3>Ampliação e redução</h3><p>Para ampliar sem deformar, multiplique <b>todos</b> os lados pelo mesmo número. Os ângulos não mudam.</p><div class="ex">Retângulo 3 cm × 2 cm ampliado 2 vezes → 6 cm × 4 cm.</div>`,
function(r,i){return mix(i,[
 function(){var s=r.p(SOL5),k=r.i(1,3),nm=['faces','vértices','arestas'][k-1];return {q:(k===2?'Quantos ':'Quantas ')+nm+' tem um '+s[0]+'?',a:String(s[k]),s:['Faces = paredes, arestas = quinas, vértices = pontas.','O '+s[0]+' tem '+s[1]+' faces, '+s[3]+' arestas e '+s[2]+' vértices.']};},
 function(){var p=r.p(POL5);return r.f()<0.5?{q:'Como se chama o polígono de '+p[0]+' lados?',a:p[1][0].toUpperCase()+p[1].slice(1),s:['O nome vem do número de lados.',p[0]+' lados → '+p[1]+'.']}:{q:'Quantos lados tem um '+p[1]+'?',a:String(p[0]),s:['O nome diz o número de lados.','O '+p[1]+' tem '+p[0]+' lados.']};},
 function(){var g=r.p([r.i(10,85),90,r.i(95,175)]),c=g<90?'Agudo':g===90?'Reto':'Obtuso';return {q:'Um ângulo de '+g+'° é agudo, reto ou obtuso?',a:c,s:['Agudo < 90°; reto = 90°; obtuso entre 90° e 180°.',g+'° → '+c.toLowerCase()+'.']};},
 function(){var v=r.p([['1/4 de volta',90],['meia volta',180],['3/4 de volta',270],['uma volta inteira',360]]);return {q:'Quantos graus tem '+v[0]+'?',a:v[1]+'°',s:['Uma volta inteira tem 360°.','Então '+v[0]+' = '+v[1]+'°.']};},
 function(){var a=r.i(2,9),b=r.i(2,9),k=r.i(2,4);return {q:'Um retângulo de '+a+' cm por '+b+' cm foi ampliado '+k+' vezes. Quais são as novas medidas?',a:(a*k)+' cm por '+(b*k)+' cm',s:['Multiplique todos os lados por '+k+'.',a+' × '+k+' = '+(a*k)+'; '+b+' × '+k+' = '+(b*k)+'.']};},
 function(){var a=r.i(2,9)*2,b=r.i(2,9)*2;return {q:'Uma figura de '+a+' cm por '+b+' cm foi reduzida à metade. Quais são as novas medidas?',a:(a/2)+' cm por '+(b/2)+' cm',s:['Reduzir à metade: divida todos os lados por 2.',a+' ÷ 2 = '+(a/2)+'; '+b+' ÷ 2 = '+(b/2)+'.']};}
 ]);});

/* 9. Localização no plano */
topic5('5-plano-cartesiano','Localização no plano: coordenadas e deslocamentos','Geometria','plano cartesiano coordenadas par ordenado mapa malha deslocamento',
`<h3>Coordenadas</h3><p>Um ponto é escrito como <b>(x, y)</b>: primeiro quantas casas para a <b>direita</b>, depois quantas para <b>cima</b>, a partir da origem (0, 0).</p><div class="ex">(3, 2) → 3 para a direita e 2 para cima. Cuidado: (3, 2) e (2, 3) são pontos diferentes!</div>
<h3>Deslocamentos</h3><ul><li>Para a direita → soma no x. Para a esquerda → tira do x.</li><li>Para cima → soma no y. Para baixo → tira do y.</li></ul><div class="ex">De (4, 1), andando 2 para a esquerda e 3 para cima → (2, 4).</div>`,
function(r,i){return mix(i,[
 function(){var x=r.i(0,6),y=r.i(0,6),a=r.i(1,5),b=r.i(1,5);return {q:'Partindo do ponto ('+x+', '+y+'), ande '+a+' para a direita e '+b+' para cima. Em que ponto você chega?',a:'('+(x+a)+', '+(y+b)+')',s:['Direita soma no x: '+x+' + '+a+' = '+(x+a)+'.','Cima soma no y: '+y+' + '+b+' = '+(y+b)+'.']};},
 function(){var x=r.i(4,10),y=r.i(4,10),a=r.i(1,3),b=r.i(1,3);return {q:'Partindo do ponto ('+x+', '+y+'), ande '+a+' para a esquerda e '+b+' para baixo. Em que ponto você chega?',a:'('+(x-a)+', '+(y-b)+')',s:['Esquerda tira do x: '+x+' − '+a+' = '+(x-a)+'.','Baixo tira do y: '+y+' − '+b+' = '+(y-b)+'.']};},
 function(){var y=r.i(0,8),a=r.i(0,5),c=r.i(a+1,12);return {q:'Quantas casas separam os pontos ('+a+', '+y+') e ('+c+', '+y+')?',a:String(c-a)+' casas',s:['O y é igual: estão na mesma linha.','Diferença dos x: '+c+' − '+a+' = '+(c-a)+'.']};},
 function(){var x1=r.i(0,4),y1=r.i(0,4),x2=x1+r.i(2,6),y2=y1+r.i(2,5);return {q:'Um retângulo tem vértices em ('+x1+', '+y1+'), ('+x2+', '+y1+') e ('+x2+', '+y2+'). Qual é o quarto vértice?',a:'('+x1+', '+y2+')',s:['Os lados do retângulo são retos: o vértice que falta tem o x de ('+x1+', '+y1+') e o y de ('+x2+', '+y2+').','Quarto vértice: ('+x1+', '+y2+').']};},
 function(){var x=r.i(1,9),y=r.i(1,9);while(y===x)y=r.i(1,9);return {q:'No ponto ('+x+', '+y+'), quantas casas andamos para cima a partir da origem?',a:String(y),s:['O segundo número é o y: quanto se anda para cima.','Para cima: '+y+'.']};}
 ]);});

/* 10. Medidas */
var CONV5=[['m','cm',100],['km','m',1000],['cm','mm',10],['kg','g',1000],['L','mL',1000],['m','mm',1000]];
topic5('5-medidas','Medidas: conversões, perímetro, área e volume','Grandezas e medidas','metro centímetro quilômetro grama quilograma litro mililitro conversão perímetro área volume cubinhos tempo',
`<h3>Conversões</h3><ul><li>1 km = 1.000 m &nbsp; 1 m = 100 cm &nbsp; 1 cm = 10 mm</li><li>1 kg = 1.000 g &nbsp; 1 L = 1.000 mL</li></ul><p>Da unidade maior para a menor → <b>multiplica</b>. Da menor para a maior → <b>divide</b>.</p><div class="ex">2,5 m = 2,5 × 100 = <b>250 cm</b>. &nbsp; 750 g = 750 ÷ 1000 = <b>0,75 kg</b>.</div>
<h3>Perímetro</h3><p>É a medida do <b>contorno</b>: some todos os lados.</p><div class="ex">Retângulo 8 m × 5 m → 8 + 5 + 8 + 5 = <b>26 m</b>.</div>
<h3>Área</h3><p>É quanto espaço a figura ocupa, contado em quadradinhos. No retângulo: base × altura.</p><div class="ex">8 m × 5 m = <b>40 m²</b>.</div>
<h3>Volume</h3><p>Quantos cubinhos cabem: comprimento × largura × altura.</p><div class="ex">Caixa 4 × 3 × 2 → <b>24 cubinhos</b>.</div>`,
function(r,i){return mix(i,[
 function(){var c=r.p(CONV5),x=r.i(2,95)/10;if(c[2]===10)x=r.i(2,40)/2;return {q:'Quantos '+c[1]+' há em '+n(x)+' '+c[0]+'?',a:n(x*c[2])+' '+c[1],s:['1 '+c[0]+' = '+n(c[2])+' '+c[1]+'.','Maior para menor → multiplica: '+n(x)+' × '+n(c[2])+' = '+n(x*c[2])+'.']};},
 function(){var c=r.p(CONV5),y=r.i(1,40)*c[2]/(c[2]>=100?20:2);y=Math.round(y);return {q:'Escreva '+n(y)+' '+c[1]+' em '+c[0]+'.',a:n(y/c[2])+' '+c[0],s:['1 '+c[0]+' = '+n(c[2])+' '+c[1]+'.','Menor para maior → divide: '+n(y)+' ÷ '+n(c[2])+' = '+n(y/c[2])+'.']};},
 function(){var a=r.i(3,25),b=r.i(2,20);return {q:'Qual é o perímetro de um retângulo de '+a+' m por '+b+' m?',a:(2*(a+b))+' m',s:['Some os 4 lados: '+a+' + '+b+' + '+a+' + '+b+'.','= '+(2*(a+b))+' m.']};},
 function(){var a=r.i(3,25),b=r.i(2,20);return {q:'Qual é a área de um retângulo de '+a+' m por '+b+' m?',a:(a*b)+' m²',s:['Área do retângulo = base × altura.',a+' × '+b+' = '+(a*b)+' m².']};},
 function(){var a=r.i(2,8),b=r.i(2,6),c=r.i(2,5);return {q:'Uma caixa tem '+a+' cubinhos de comprimento, '+b+' de largura e '+c+' de altura. Quantos cubinhos cabem nela?',a:(a*b*c)+' cubinhos',s:['Volume = comprimento × largura × altura.',a+' × '+b+' × '+c+' = '+(a*b*c)+'.']};},
 function(){var l=r.i(3,15);return {q:'Um quadrado tem lado de '+l+' cm. Qual é o perímetro e a área?',a:'perímetro '+(4*l)+' cm e área '+(l*l)+' cm²',s:['Perímetro: 4 × '+l+' = '+(4*l)+' cm.','Área: '+l+' × '+l+' = '+(l*l)+' cm².']};},
 function(){var h=r.i(1,5),m=r.p([15,30,45,20,40]);return {q:'Quantos minutos há em '+h+' hora'+(h>1?'s':'')+' e '+m+' minutos?',a:(h*60+m)+' minutos',s:['1 hora = 60 minutos: '+h+' × 60 = '+(h*60)+'.','Some '+m+': '+(h*60+m)+' minutos.']};}
 ]);});

/* 11. Estatística e probabilidade */
topic5('5-estatistica-probabilidade','Tabelas de dupla entrada, gráficos e probabilidade','Estatística e probabilidade','tabela de dupla entrada gráfico barras pesquisa probabilidade chance fração espaço amostral possibilidades',
`<h3>Tabela de dupla entrada</h3><p>Cruza duas informações: linhas e colunas. Para achar um valor, encontre a linha e a coluna certas.</p><div class="ex">Turma A: 12 meninas e 10 meninos. Turma B: 14 meninas e 11 meninos. Total de meninas: 12 + 14 = <b>26</b>.</div>
<h3>Gráficos</h3><p>A barra mais alta mostra o maior valor. Para comparar, subtraia os valores das barras.</p>
<h3>Probabilidade</h3><p>Chance = <b>casos que eu quero</b> ÷ <b>todos os casos possíveis</b>, escrita como fração.</p><div class="ex">Num dado, chance de sair número par: 3 casos (2, 4, 6) em 6 → {3/6} = {1/2}.</div>
<h3>Quantas possibilidades?</h3><div class="ex">3 camisetas e 2 bermudas → 3 × 2 = <b>6 combinações</b>.</div>`,
function(r,i){return mix(i,[
 function(){var a=r.i(8,18),b=r.i(8,18),c=r.i(8,18),d=r.i(8,18),k=r.i(0,3),pr=[['Quantas meninas','das duas turmas',a+c,a+' + '+c],['Quantos meninos','das duas turmas',b+d,b+' + '+d],['Quantos alunos','da turma A',a+b,a+' + '+b],['Quantos alunos','da turma B',c+d,c+' + '+d]][k];return {q:'Tabela: Turma A → '+a+' meninas e '+b+' meninos; Turma B → '+c+' meninas e '+d+' meninos. '+pr[0]+' '+pr[1]+'?',a:String(pr[2]),s:['Ache os valores certos na tabela.',pr[3]+' = '+pr[2]+'.']};},
 function(){var az=r.i(1,9),vm=r.i(1,9);return {q:'Num saco há '+az+' bola'+(az>1?'s azuis':' azul')+' e '+vm+' vermelha'+(vm>1?'s':'')+'. Qual a chance de tirar uma bola azul?',a:F(az,az+vm),s:['Casos que eu quero: '+az+' azuis.','Total: '+az+' + '+vm+' = '+(az+vm)+'. Chance: '+F(az,az+vm)+'.']};},
 function(){var ev=r.p([['um número par',3],['um número ímpar',3],['o número 6',1],['um número maior que 4',2],['um número menor que 3',2],['um número maior que 2',4],['um número menor que 6',5]]);return {q:'Ao jogar um dado, qual a chance de sair '+ev[0]+'?',a:F(ev[1],6),s:['O dado tem 6 resultados possíveis.','Casos que servem: '+ev[1]+'. Chance: '+F(ev[1],6)+'.']};},
 function(){var a=r.i(2,6),b=r.i(2,5),it=r.p([['camisetas','bermudas'],['sabores de sorvete','tipos de cobertura'],['tipos de pão','recheios']]);return {q:'Com '+a+' '+it[0]+' e '+b+' '+it[1]+', quantas combinações diferentes dá para fazer?',a:String(a*b)+' combinações',s:['Para cada uma das '+a+' opções, há '+b+' escolhas.',a+' × '+b+' = '+(a*b)+'.']};},
 function(){var F5=r.sh(['banana','maçã','uva','manga','laranja']).slice(0,3),Qv=[r.i(4,20),r.i(4,20),r.i(4,20)];while(Qv[0]===Qv[1]||Qv[1]===Qv[2]||Qv[0]===Qv[2])Qv[r.i(0,2)]=r.i(4,20);var mx=Math.max.apply(null,Qv),mn=Math.min.apply(null,Qv);return {q:'Num gráfico de barras sobre fruta preferida: '+F5.map(function(f,k){return f+' '+Qv[k];}).join(', ')+'. Quantos votos a mais teve a fruta mais votada em relação à menos votada?',a:String(mx-mn),s:['Mais votada: '+mx+'. Menos votada: '+mn+'.',mx+' − '+mn+' = '+(mx-mn)+'.']};}
 ]);});
