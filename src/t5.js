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

/* 10b. Horas: relógio, quanto falta e quanto tempo passou */
function pad2(x){return (x<10?'0':'')+x;}
function hm5(h,m){return pad2(h)+':'+pad2(m);}
function dur5(t){var h=Math.floor(t/60),m=t%60;if(!h)return m+' minuto'+(m===1?'':'s');var s=h+' hora'+(h>1?'s':'');return m?s+' e '+m+' minuto'+(m===1?'':'s'):s;}
function per5(h){return h<5?'da madrugada':h<12?'da manhã':h<18?'da tarde':'da noite';}
function h12(h){var x=h%12;return x===0?12:x;}
function fala5(h,m){var hh=h===12&&m===0?'meio-dia':h12(h)+(m===0?'':m===30?' e meia':' e '+m);return h===12&&m===0?hh:hh+' '+per5(h);}
function relogio5(h,m,w){w=w||150;var s='<svg viewBox="0 0 120 120" width="'+w+'" height="'+w+'" role="img" aria-label="Relógio de ponteiros"><circle cx="60" cy="60" r="56" fill="#FFF6DA" stroke="#0E1B3D" stroke-width="3"/>';
 for(var k=0;k<60;k++){var a=k*Math.PI/30,r1=k%5?51:47,x1=60+r1*Math.sin(a),y1=60-r1*Math.cos(a),x2=60+54*Math.sin(a),y2=60-54*Math.cos(a);s+='<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="#0E1B3D" stroke-width="'+(k%5?0.8:2)+'"/>';}
 for(var q=1;q<=12;q++){var b=q*Math.PI/6;s+='<text x="'+(60+39*Math.sin(b)).toFixed(1)+'" y="'+(60-39*Math.cos(b)+4.5).toFixed(1)+'" text-anchor="middle" font-size="13" font-weight="700" fill="#0E1B3D">'+q+'</text>';}
 var ah=((h%12)+m/60)*Math.PI/6,am=m*Math.PI/30;
 s+='<line x1="60" y1="60" x2="'+(60+22*Math.sin(ah)).toFixed(1)+'" y2="'+(60-22*Math.cos(ah)).toFixed(1)+'" stroke="#C0392B" stroke-width="6" stroke-linecap="round"/>';
 s+='<line x1="60" y1="60" x2="'+(60+33*Math.sin(am)).toFixed(1)+'" y2="'+(60-33*Math.cos(am)).toFixed(1)+'" stroke="#1F6FEB" stroke-width="3.5" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#0E1B3D"/></svg>';
 return '<div style="text-align:center;margin:6px 0">'+s+'</div>';}
/* tira repetidas e a resposta certa das alternativas erradas; completa até 3 */
function erradas5(certa,lista,extra){var out=[],vis={};vis[certa]=1;lista.concat(extra||[]).forEach(function(x){if(x&&!vis[x]&&out.length<3){vis[x]=1;out.push(x);}});return out;}
var NOMES5=['Ana','Lucas','Bia','Davi','Júlia','Pedro','Lara','Caio'];
var EVENTOS5=['Um filme','O jogo de futebol','A festa','A viagem de ônibus','A aula de reforço','O desenho animado'];
/* hora do dia em minutos → texto (passa da meia-noite: volta pro 00) */
function hmT5(T){T=((T%1440)+1440)%1440;return hm5(Math.floor(T/60),T%60);}
/* passo a passo da ponte entre dois horários (T em minutos; T2 > T1) */
function ponte5(T1,T2){var st=[],hc=Math.ceil(T1/60)*60,pz=[];
 if(T2<=hc||Math.floor(T1/60)===Math.floor(T2/60)){st.push('De '+hmT5(T1)+' até '+hmT5(T2)+': '+(T2%60||60)+' − '+(T1%60)+' = '+(T2-T1)+' minutos.');}
 else{if(T1%60){st.push('De '+hmT5(T1)+' até '+hmT5(hc)+' (hora cheia): 60 − '+(T1%60)+' = '+(hc-T1)+' minutos.');pz.push((hc-T1)+' min');}
  var hf=Math.floor(T2/60)*60;if(hf>hc){var nh=(hf-hc)/60;st.push('De '+hmT5(hc)+' até '+hmT5(hf)+': '+nh+' hora'+(nh>1?'s':'')+'.'+((hc<1440&&hf>=1440)?' (Passou da meia-noite: depois de 23:00 vem 00:00.)':''));pz.push(nh+' h');}
  if(T2%60){st.push('De '+hmT5(hf)+' até '+hmT5(T2)+': '+(T2%60)+' minutos.');pz.push((T2%60)+' min');}
  if(pz.length>1)st.push('Junte tudo: '+pz.join(' + ')+'.');}
 st.push('Total: '+dur5(T2-T1)+'.');return st;}
/* erro comum: subtrair direto como se a hora tivesse 100 minutos */
function ingenuo5(T1,T2){var h=Math.floor(T2/60)-Math.floor(T1/60),m=T2%60-T1%60;if(m<0){h--;m+=100;}if(h<0)return '';return h?h+' hora'+(h>1?'s':'')+(m?' e '+m+' minutos':''):m+' minutos';}
function errDur5(t,T1,T2){var a=[ingenuo5(T1,T2),dur5(t+60),t>70?dur5(t-60):dur5(t+30)],b=[dur5(t+10),t>20?dur5(t-10):dur5(t+20),dur5(t+20)];return erradas5(dur5(t),a,b);}
var LUGARES5=['a aula de reforço','o jogo do Sport','o almoço','o ônibus da escola','o aniversário da prima','a missa','o treino'];

var horasOrdem5=null;
function mixHoras5(r,i,fns){if(i===0||!horasOrdem5||horasOrdem5.length!==fns.length){horasOrdem5=fns.map(function(_,k){return k;});for(var k=horasOrdem5.length-1;k>0;k--){var j=Math.floor(r.f()*(k+1)),x=horasOrdem5[k];horasOrdem5[k]=horasOrdem5[j];horasOrdem5[j]=x;}}return fns[horasOrdem5[i%fns.length]]();}
topic5('5-horas','Horas: relógio, quanto falta e quanto tempo passou','Grandezas e medidas','horas minutos relógio ponteiro digital meia hora quarto de hora quanto falta duração intervalo de tempo tempo',
`<h3>1 hora = 60 minutos (e não 100!)</h3><p>O relógio não conta de 100 em 100 como o dinheiro. Ele conta até <b>60</b>: quando os minutos chegam a 60, vira <b>mais 1 hora</b> e os minutos voltam para 00.</p>
<div class="ex">19:59 → mais 1 minuto → <b>20:00</b>. Nunca existe 19:60 ou 19:75!</div>
<ul><li><b>Meia hora</b> = 30 minutos</li><li><b>Quarto de hora</b> = 15 minutos</li><li><b>Hora cheia</b> = quando os minutos estão em 00 (ex.: 20:00)</li></ul>
<h3>O relógio de ponteiros</h3>`+relogio5(7,30,170)+`<ul><li>O ponteiro <b style="color:#C0392B">pequeno</b> mostra a <b>hora</b>.</li><li>O ponteiro <b style="color:#1F6FEB">grande</b> mostra os <b>minutos</b>.</li><li>Cada número vale <b>5 minutos</b>: conte de 5 em 5 (1 → 5, 2 → 10, 3 → 15… 6 → 30… 9 → 45).</li></ul>
<div class="ex">No relógio acima: o pequeno passou do 7 e o grande está no 6 → 6 × 5 = 30 → <b>7 e meia (7:30)</b>.</div>
<h3>O relógio digital e as 24 horas</h3><p>O dia tem 24 horas. Depois do meio-dia (12:00), o relógio digital continua contando: 13, 14, 15… até 23. Para falar do jeito de casa, <b>tire 12</b>.</p>
<div class="ex">19:30 → 19 − 12 = 7 → <b>sete e meia da noite</b>. &nbsp; 15:00 → <b>3 da tarde</b>. &nbsp; 21:00 → <b>9 da noite</b>.</div>
<h3>Quanto falta para a hora cheia?</h3><p>Faça <b>60 − os minutos</b>.</p>
<div class="ex">São <b>19:30</b>. Quanto falta para as 20:00? → 60 − 30 = <b>30 minutos</b> (meia hora).<br>São 19:45 → 60 − 45 = <b>15 minutos</b>. &nbsp; São 19:50 → 60 − 50 = <b>10 minutos</b>.</div>
<p>Dica: no relógio de ponteiros, conte de 5 em 5 o caminho do ponteiro grande até o 12.</p>
<h3>Quanto falta para um horário mais longe?</h3><p>Use a mesma ponte: até a hora cheia, depois as horas inteiras, depois os minutos.</p>
<div class="ex">São <b>14:20</b>. Quanto falta para as <b>17:00</b>?<br>14:20 → 15:00 = <b>40 min</b><br>15:00 → 17:00 = <b>2 horas</b><br>Falta: <b>2 horas e 40 minutos</b>. (Cuidado: 17:00 − 14:20 “direto” dá errado!)</div>
<h3>Quanto tempo passou? Use a ponte</h3><p>Não subtraia os números direto! Vá pulando: primeiro até a <b>hora cheia</b>, depois as <b>horas inteiras</b>, depois os <b>minutos que sobram</b>.</p>
<div class="ex">De <b>18:40</b> até <b>20:15</b>:<br>18:40 → 19:00 = <b>20 min</b><br>19:00 → 20:00 = <b>1 hora</b><br>20:00 → 20:15 = <b>15 min</b><br>Total: 1 hora + 20 + 15 = <b>1 hora e 35 minutos</b>.</div>
<h3>Que horas serão daqui a pouco?</h3><p>Some as horas com as horas e os minutos com os minutos. Se os minutos passarem de 60, tire 60 e <b>suba 1 hora</b>.</p>
<div class="ex">São 19:30. Daqui a 1 hora e meia (1 h e 30 min):<br>horas: 19 + 1 = 20 &nbsp; minutos: 30 + 30 = 60 → vira 1 hora<br>Resposta: <b>21:00</b>. É a hora em que termina a aula de 19:30 que dura 1h30!</div>`,
function(r,i){return mixHoras5(r,i,[
 /* 12. quanto falta para uma hora cheia mais longe */
 function(){var h=r.i(7,18),m=r.p([10,15,20,25,35,40,45,50]),H=h+r.i(2,4),T1=h*60+m,T2=H*60,t=T2-T1;
  return {q:'Agora são '+hm5(h,m)+'. Quanto tempo falta para as '+hm5(H,0)+'?',a:dur5(t),o:errDur5(t,T1,T2),s:ponte5(T1,T2)};},
 /* 13. quanto falta para um horário que não é hora cheia */
 function(){var lg=r.p(LUGARES5),h=r.i(7,19),m=r.p([20,25,35,40,45,50,55]),d=r.p([25,35,40,50,55,65,70,85,95,100,115,125,140]),T1=h*60+m,T2=T1+d;if(T2%60===0){T2+=10;d+=10;}
  return {q:'Agora são '+hm5(h,m)+'. '+lg.charAt(0).toUpperCase()+lg.slice(1)+' começa às '+hmT5(T2)+'. Quanto tempo falta?',a:dur5(d),o:errDur5(d,T1,T2),s:ponte5(T1,T2)};},
 /* 14. evento em andamento: quanto falta para acabar */
 function(){var ev=r.p(EVENTOS5),h=r.i(8,19),m=r.p([0,15,30,45]),d=r.p([60,90,120,150]),fim=h*60+m+d,ja=r.p([20,35,40,50,65,70].filter(function(x){return x<=d-15;})),ag=h*60+m+ja,f=fim-ag;
  var st=['Primeiro, a que horas termina: '+hm5(h,m)+' + '+dur5(d)+' = '+hmT5(fim)+'.'].concat(ponte5(ag,fim));
  return {q:ev+' começou às '+hm5(h,m)+' e dura '+dur5(d)+'. Agora são '+hmT5(ag)+'. Quanto tempo falta para acabar?',a:dur5(f),o:erradas5(dur5(f),[dur5(ja),dur5(d-ja+60),dur5(f+15)],[dur5(f+10),dur5(f>20?f-10:f+30)]),s:st};},
 /* 15. há quanto tempo (quanto tempo passou até agora) */
 function(){var nm=r.p(NOMES5),c=r.p([['acordou','está acordado(a)'],['chegou na escola','está na escola'],['começou a estudar','está estudando'],['saiu de casa','está fora de casa']]),h=r.i(6,15),m=r.p([10,15,20,30,40,45,50]),t=r.p([35,45,55,65,80,95,110,125,145,170]),T1=h*60+m,T2=T1+t;
  return {q:nm+' '+c[0]+' às '+hm5(h,m)+'. Agora são '+hmT5(T2)+'. Há quanto tempo '+nm+' '+c[1]+'?',a:dur5(t),o:errDur5(t,T1,T2),s:ponte5(T1,T2)};},
 /* 16. dois relógios de ponteiros */
 function(){var h1=r.i(1,8),k1=r.i(1,11),m1=k1*5,t=r.p([25,35,40,50,55,65,70,80,95,100,110,130]),T1=h1*60+m1,T2=T1+t,h2=Math.floor(T2/60),m2=T2%60;
  var st=['Primeiro relógio: '+h1+':'+pad2(m1)+'. Segundo relógio: '+h2+':'+pad2(m2)+'.'].concat(ponte5(T1,T2));
  return {q:'Lucas começou a ler quando o relógio marcava:'+relogio5(h1,m1,120)+'E parou quando marcava:'+relogio5(h2,m2,120)+'Quanto tempo ele leu?',a:dur5(t),o:errDur5(t,T1,T2),s:st};},
 /* 17. atrasado ou adiantado */
 function(){var it=r.p([['O ônibus','deveria passar','passou'],['A aula','deveria começar','começou'],['O pai de Bia','combinou de chegar','chegou'],['O jogo','estava marcado para','começou']]),h=r.i(7,19),m=r.p([0,10,15,20,30,40,45,50]),d=r.p([5,10,12,15,18,20,25,35,40]),T1=h*60+m,T2=T1+d;
  return {q:it[0]+' '+it[1]+' às '+hm5(h,m)+', mas '+it[2]+' às '+hmT5(T2)+'. Quantos minutos de atraso?',a:d+' minutos',o:erradas5(d+' minutos',[(ingenuo5(T1,T2)),(d+10)+' minutos',(d+40)+' minutos'],[(d+5)+' minutos',(d>5?d-5:d+15)+' minutos']),s:ponte5(T1,T2)};},
 /* 18. passa da meia-noite (sono) */
 function(){var nm=r.p(NOMES5),h=r.i(20,23),m=r.p([0,15,30,40,45]),H=r.i(5,7),M=r.p([0,10,15,30,45]),T1=h*60+m,T2=1440+H*60+M,t=T2-T1;
  return {q:nm+' foi dormir às '+hm5(h,m)+' e acordou às '+hm5(H,M)+' do dia seguinte. Quanto tempo '+nm+' dormiu?',a:dur5(t),o:erradas5(dur5(t),[dur5(Math.abs((h-H)*60+(m-M))),dur5(t+60),dur5(t-60)],[dur5(t+30),dur5(t-30)]),s:ponte5(T1,T2)};},
 /* 19. quanto falta de uma viagem (subtrair tempo) */
 function(){var c=r.p([['A viagem de Recife até Caruaru','dura'],['O filme','dura'],['A prova','dura'],['A festa','vai durar']]),d=r.p([120,150,180,90,210]),ja=r.p([40,50,65,75,85,100,25]);if(ja>=d)ja=d-35;var f=d-ja;
  var st=['Total: '+dur5(d)+' = '+d+' minutos. Já passou: '+(ja<60?ja+' minutos.':dur5(ja)+' = '+ja+' minutos.'),'Falta: '+d+' − '+ja+' = '+f+' minutos.',f>=60?f+' minutos = '+dur5(f)+' (tire 60 para cada hora).':'Resposta: '+f+' minutos.'];
  var ing=Math.floor(d/60)-Math.floor(ja/60),im=(d%60)-(ja%60);if(im<0){ing--;im+=100;}
  return {q:c[0]+' '+c[1]+' '+dur5(d)+'. Já se passaram '+dur5(ja)+'. Quanto tempo ainda falta?',a:dur5(f),o:erradas5(dur5(f),[ing>=0?(ing?ing+' hora'+(ing>1?'s':'')+(im?' e '+im+' minutos':''):im+' minutos'):'',dur5(f+60),dur5(f+20)],[dur5(f+10),dur5(f>15?f-10:f+30)]),s:st};},
 /* 20. quem levou mais tempo (comparar duas durações) */
 function(){var a1=r.i(13,15)*60+r.p([10,20,40,50]),t1=r.p([35,45,50,70,80]),b1=a1+r.p([15,25,30]),t2=t1+r.p([10,15,20,25]),ex=t2-t1;
  var st=['Ana: de '+hmT5(a1)+' até '+hmT5(a1+t1)+' = '+dur5(t1)+'.','Pedro: de '+hmT5(b1)+' até '+hmT5(b1+t2)+' = '+dur5(t2)+'.','Pedro estudou mais: '+t2+' − '+t1+' = '+ex+' minutos a mais.'];
  return {q:'Ana estudou das '+hmT5(a1)+' às '+hmT5(a1+t1)+'. Pedro estudou das '+hmT5(b1)+' às '+hmT5(b1+t2)+'. Quanto tempo Pedro estudou a mais que Ana?',a:ex+' minutos',o:erradas5(ex+' minutos',[(ex+10)+' minutos',(ex+20)+' minutos',(b1-a1)+' minutos'],[(ex+5)+' minutos',(ex>5?ex-5:ex+15)+' minutos']),s:st};},
 /* 21. relógio de ponteiros: quanto falta para um horário mais à frente */
 function(){var h=r.i(1,8),k=r.i(1,11),m=k*5,H=h+r.i(1,3),M=r.p([0,0,30]),T1=h*60+m,T2=H*60+M;if(T2<=T1)T2+=60;var t=T2-T1;
  var st=['O relógio marca '+h+':'+pad2(m)+' (ponteiro grande no '+k+': '+k+' × 5 = '+m+').'].concat(ponte5(T1,T2));
  return {q:relogio5(h,m)+'Quanto tempo falta para as '+Math.floor(T2/60)+':'+pad2(T2%60)+'?',a:dur5(t),o:errDur5(t,T1,T2),s:st};},
 /* 22. a que horas começou (voltar mais de 1 hora) */
 function(){var ev=r.p(EVENTOS5),h=r.i(10,21),m=r.p([0,5,10,20,25,40]),d=r.p([75,85,95,105,110,130,145]),T2=h*60+m,T1=T2-d,ok=hmT5(T1),dh=Math.floor(d/60),dm=d%60;
  var st=['Volte primeiro as horas inteiras: '+hm5(h,m)+' − '+dh+' hora'+(dh>1?'s':'')+' = '+hm5(h-dh,m)+'.'];
  if(dm<=m)st.push('Agora volte '+dm+' minutos: '+m+' − '+dm+' = '+(m-dm)+' → '+ok+'.');else st.push('Agora volte '+dm+' minutos: até '+hm5(h-dh,0)+' são '+m+' min; faltam '+(dm-m)+' min: 60 − '+(dm-m)+' = '+(T1%60)+' → '+ok+'.');
  st.push('Confira: '+ok+' + '+dur5(d)+' = '+hm5(h,m)+'.');
  return {q:ev+' terminou às '+hm5(h,m)+' e durou '+dur5(d)+'. A que horas começou?',a:ok,o:erradas5(ok,[hmT5(T2+d),hmT5(T1+60),hmT5(T1-20)],[hmT5(T1+10),hmT5(T1-10)]),s:st};},
 /* 23. até que horas preciso sair */
 function(){var nm=r.p(NOMES5),lg=r.p(LUGARES5),h=r.i(8,20),m=r.p([0,10,15,30]),d=r.p([15,20,25,35,40,45,50,55]),T2=h*60+m,T1=T2-d,ok=hmT5(T1);
  return {q:lg.charAt(0).toUpperCase()+lg.slice(1)+' começa às '+hm5(h,m)+'. '+nm+' leva '+d+' minutos para chegar lá. Até que horas, no máximo, '+nm+' precisa sair de casa?',a:ok,o:erradas5(ok,[hmT5(T2+d),hmT5(T1+10),hmT5(T1-60)],[hmT5(T1-10),hmT5(T1+20)]),
  s:['Precisamos voltar '+d+' minutos a partir de '+hm5(h,m)+'.',d<=m?'Minutos: '+m+' − '+d+' = '+(m-d)+'.':'Volte até '+hm5(h,0)+' ('+m+' min). Faltam '+(d-m)+' min: 60 − '+(d-m)+' = '+(T1%60)+', na hora anterior.','Tem que sair até '+ok+'. Confira: '+ok+' + '+d+' min = '+hm5(h,m)+'.']};},
 /* 24. quanto falta para a meia-noite ou o meio-dia */
 function(){var noite=r.i(0,1),h=noite?r.i(19,23):r.i(8,11),m=r.p([5,15,20,35,40,45,50]),T1=h*60+m,T2=noite?1440:720,t=T2-T1;
  return {q:'São '+hm5(h,m)+'. Quanto tempo falta para '+(noite?'a meia-noite (00:00)':'o meio-dia (12:00)')+'?',a:dur5(t),o:errDur5(t,T1,T2),s:(noite?['Meia-noite é quando o dia acaba: 24:00, que o relógio mostra como 00:00.']:[]).concat(ponte5(T1,T2))};},
 /* 25. somar dois tempos */
 function(){var nm=r.p(NOMES5),c=r.p([['estudou','de manhã','à tarde'],['treinou','no sábado','no domingo'],['jogou videogame','antes do almoço','depois do jantar']]),a=r.p([35,40,45,50,55]),b=r.p([25,30,45,50,80,85,95]),t=a+b,sm=a+b%60;
  return {q:nm+' '+c[0]+' '+dur5(a)+' '+c[1]+' e '+dur5(b)+' '+c[2]+'. Quanto tempo no total?',a:dur5(t),o:erradas5(dur5(t),[Math.floor(b/60)?Math.floor(b/60)+' hora e '+sm+' minutos':dur5(t+30),dur5(t+10),dur5(t+60)],[dur5(t-10),dur5(t+30)]),
  s:['Some os minutos: '+a+' + '+b+' = '+t+' minutos.',t>=60?'Passou de 60: '+t+' − 60 = '+(t-60)+' → 1 hora'+(t>=120?'… e mais: '+(t-120)+' depois de 2 horas':' e '+(t-60)+' minutos')+'.':'Não passou de 60.','Total: '+dur5(t)+'.']};},
 /* 26. horas e minutos → só minutos */
 function(){var h=r.i(1,3),m=r.p([5,10,15,20,25,40,45,50]),t=h*60+m;
  return {q:dur5(t)+' são quantos minutos ao todo?',a:t+' minutos',o:erradas5(t+' minutos',[(h*100+m)+' minutos',(h*60)+' minutos',(t+60)+' minutos'],[(t-10)+' minutos',(h*10+m)+' minutos']),
  s:['Cada hora tem 60 minutos: '+h+' × 60 = '+(h*60)+' minutos.','Some os minutos que sobram: '+(h*60)+' + '+m+' = '+t+' minutos.']};},
 /* 27. minutos e segundos, dias e horas */
 function(){var c=r.p([function(){var x=r.i(2,9);return ['Quantos segundos há em '+x+' minutos?',(x*60)+' segundos',[(x*100)+' segundos',(x*10)+' segundos',(x*60+60)+' segundos'],['1 minuto = 60 segundos.',x+' × 60 = '+(x*60)+' segundos.']];},
  function(){var x=r.i(2,5);return ['Quantas horas há em '+x+' dias?',(x*24)+' horas',[(x*12)+' horas',(x*60)+' horas',(x*24+24)+' horas'],['1 dia = 24 horas.',x+' × 24 = '+(x*24)+' horas.']];},
  function(){var x=r.p([120,180,240,300,90,150]);return ['Quantos minutos são '+x+' segundos?',(x%60?Math.floor(x/60)+' minutos e 30 segundos':(x/60)+' minutos'),[(x/10)+' minutos',(Math.floor(x/60)+1)+' minutos',(x%60?Math.floor(x/60)+' minutos':(x/60)+' minutos e 30 segundos'),(Math.floor(x/60)+2)+' minutos'],['60 segundos = 1 minuto.',x+' ÷ 60 = '+Math.floor(x/60)+(x%60?' e sobram 30 segundos.':'.')]];},
  function(){var x=r.p([1,2,3]);return ['Quantas horas há em '+x+' dia'+(x>1?'s':'')+' e meio?',(x*24+12)+' horas',[(x*24+30)+' horas',(x*24+6)+' horas',(x*12+12)+' horas'],['1 dia = 24 horas; meio dia = 12 horas.',x+' × 24 + 12 = '+(x*24+12)+' horas.']];}])();
  return {q:c[0],a:c[1],o:erradas5(c[1],c[2]),s:c[3]};},
 /* 28. fração da hora */
 function(){var c=r.p([['1/4',15,4],['3/4',45,4],['1/2',30,2],['1/3',20,3],['2/3',40,3],['1/6',10,6],['1/5',12,5],['1/10',6,10]]),nu=+c[0][0];
  return {q:'Quantos minutos tem '+c[0]+' de hora?',a:c[1]+' minutos',o:erradas5(c[1]+' minutos',[(Math.round(100/c[2])*nu)+' minutos',(c[1]+5)+' minutos',(60-c[1])+' minutos'],[(c[2]*nu*5)+' minutos',(c[1]*2)+' minutos']),
  s:['1 hora = 60 minutos. Divida em '+c[2]+' partes: 60 ÷ '+c[2]+' = '+(60/c[2])+' minutos.',nu>1?'Pegue '+nu+' partes: '+nu+' × '+(60/c[2])+' = '+c[1]+' minutos.':'Resposta: '+c[1]+' minutos.']};},
 /* 29. horários do ônibus (de tanto em tanto tempo) */
 function(){var h=r.i(5,7),m=r.p([0,10,15,20,40]),d=r.p([15,20,25,30,35,40]),k=r.i(3,5),T=h*60+m+(k-1)*d,ok=hmT5(T),ord=['','1º','2º','3º','4º','5º'];
  var st=['Do 1º até o '+ord[k]+' ônibus são '+(k-1)+' intervalos de '+d+' minutos.',(k-1)+' × '+d+' = '+((k-1)*d)+' minutos'+((k-1)*d>=60?' = '+dur5((k-1)*d):'')+'.',hm5(h,m)+' + '+dur5((k-1)*d)+' = '+ok+'.'];
  return {q:'O primeiro ônibus sai às '+hm5(h,m)+' e depois sai um a cada '+d+' minutos. A que horas sai o '+ord[k]+' ônibus?',a:ok,o:erradas5(ok,[hmT5(T+d),hmT5(T-d),hmT5(h*60+m+k*d+60)],[hmT5(T+10),hmT5(T+60)]),s:st};},
 /* 30. "faltam X para as Y" → digital */
 function(){var noite=r.i(0,1),H=noite?r.i(19,23):r.i(14,17),f=r.p([5,10,15,20,25]),T=H*60-f,ok=hmT5(T),hf=H-12;
  var fr='Faltam '+f+' minutos para as '+hf+' '+(H>=18?'da noite':'da tarde');
  return {q:'“'+fr+'”. Que horas o relógio digital está mostrando?',a:ok,o:erradas5(ok,[hm5(H,f),hmT5(T-720),hm5(H-1,f)],[hmT5(T+10),hm5(H,60-f-5)]),
  s:['À '+(H>=18?'noite':'tarde')+', some 12: '+hf+' + 12 = '+H+' → '+hm5(H,0)+'.','Faltam '+f+' minutos: volte para a hora anterior ('+(H-1)+') e faça 60 − '+f+' = '+(60-f)+' minutos.','O relógio mostra '+ok+'.']};},
 /* 31. dois passos: caminho + atividade */
 function(){var nm=r.p(NOMES5),h=r.i(7,18),m=r.p([0,10,20,30,40,45,50]),c=r.p([15,20,25,30,35]),d=r.p([45,60,90,120]),T=h*60+m+c+d,ok=hmT5(T);
  return {q:nm+' saiu de casa às '+hm5(h,m)+', levou '+c+' minutos até a escola de natação e nadou durante '+dur5(d)+'. A que horas terminou a aula de natação?',a:ok,o:erradas5(ok,[hmT5(T-c),hmT5(T+60),hmT5(T-10)],[hmT5(T+10),hmT5(T-30)]),
  s:['Chegou na natação: '+hm5(h,m)+' + '+c+' min = '+hmT5(h*60+m+c)+'.','Depois nadou '+dur5(d)+': '+hmT5(h*60+m+c)+' + '+dur5(d)+' = '+ok+'.','Ou some tudo: '+c+' + '+d+' = '+(c+d)+' minutos = '+dur5(c+d)+'.']};},
 /* 1. ler o relógio de ponteiros */
 function(){var h=r.i(1,12),mm=r.i(1,11),m=mm*5,nx=h%12+1;
  return {q:relogio5(h,m)+'Que horas o relógio está marcando?',a:h+':'+pad2(m),o:erradas5(h+':'+pad2(m),[mm+':'+pad2((h*5)%60),nx+':'+pad2(m),h+':'+pad2(mm)],[h+':'+pad2((m+5)%60)]),
  s:['O ponteiro pequeno (vermelho) já passou do '+h+', mas ainda não chegou no '+nx+': são '+h+' horas.','O ponteiro grande (azul) está no '+mm+'. Cada número vale 5 minutos: '+mm+' × 5 = '+m+' minutos.','O relógio marca '+h+':'+pad2(m)+'.']};},
 /* 2. quanto falta para a hora cheia */
 function(){var h=r.i(6,22),m=r.p([10,15,20,25,30,35,40,45,50,55,5,37,48,52]),f=60-m;
  return {q:'Agora são '+hm5(h,m)+'. Quanto tempo falta para as '+hm5(h+1,0)+'?',a:f+' minutos',o:erradas5(f+' minutos',[(100-m)+' minutos',m+' minutos',(f+10)+' minutos'],[(f+5)+' minutos']),
  s:['Lembre: 1 hora tem 60 minutos (não 100).','Até a hora cheia: 60 − '+m+' = '+f+' minutos.']};},
 /* 3. quanto tempo durou (ponte) */
 function(){var h1=r.i(7,19),m1=r.p([0,10,15,20,30,40,45,50]),t=r.p([25,30,40,45,50,70,75,80,90,95,100,105,110,120,135,150]),T=h1*60+m1+t,h2=Math.floor(T/60),m2=T%60,ev=r.p(EVENTOS5);
  var st=[];if(m1===0){st.push('Começou numa hora cheia ('+hm5(h1,0)+').');}else{st.push('De '+hm5(h1,m1)+' até '+hm5(h1+1,0)+': 60 − '+m1+' = '+(60-m1)+' minutos.');}
  var hc=m1===0?h1:h1+1;if(h2>hc)st.push('De '+hm5(hc,0)+' até '+hm5(h2,0)+': '+(h2-hc)+' hora'+(h2-hc>1?'s':'')+'.');if(h2>=hc&&m2>0)st.push('De '+hm5(h2,0)+' até '+hm5(h2,m2)+': '+m2+' minutos.');if(h2<hc)st[0]='De '+hm5(h1,m1)+' até '+hm5(h2,m2)+': '+m2+' − '+m1+' = '+t+' minutos.';
  st.push('Total: '+dur5(t)+'.');
  var ing=(h2-h1)*60+Math.abs(m2-m1);
  return {q:ev+' começou às '+hm5(h1,m1)+' e terminou às '+hm5(h2,m2)+'. Quanto tempo durou?',a:dur5(t),o:erradas5(dur5(t),[dur5(ing),dur5(t+60),t>60?dur5(t-60):dur5(t+30)],[dur5(t+10),dur5(t+20)]),s:st};},
 /* 4. que horas serão */
 function(){var h=r.i(7,20),m=r.p([10,15,20,30,35,40,45,50]),d=r.p([20,25,30,40,45,50,60,75,90,105,120]),T=h*60+m+d,H=Math.floor(T/60),M=T%60,dh=Math.floor(d/60),dm=d%60,soma=m+dm;
  var st=[dh?'Daqui a '+dur5(d)+' = '+dh+' hora'+(dh===1?'':'s')+' e '+dm+' minutos.':'São só minutos: a hora fica igual por enquanto.','Horas: '+h+' + '+dh+' = '+(h+dh)+'. Minutos: '+m+' + '+dm+' = '+soma+'.'];
  if(soma>=60)st.push('Passou de 60! Tire 60: '+soma+' − 60 = '+(soma-60)+' minutos, e a hora sobe 1: '+H+'.');st.push('Serão '+hm5(H,M)+'.');
  var ok=hm5(H,M);
  return {q:'São '+hm5(h,m)+'. Que horas serão daqui a '+dur5(d)+'?',a:ok,o:erradas5(ok,[soma>=60?(h+dh)+':'+soma:hm5(H+1,M),hm5(H,(M+10)%60),hm5(Math.max(0,H-1),M)],[hm5(H,(M+20)%60)]),s:st};},
 /* 5. a que horas saiu (voltar no tempo) */
 function(){var nm=r.p(NOMES5),h=r.i(9,21),m=r.p([0,10,15,20,30,40]),d=r.p([20,30,40,45,50,90]),T=h*60+m-d,H=Math.floor(T/60),M=T%60,ok=hm5(H,M);
  var st=['Voltar '+dur5(d)+' a partir de '+hm5(h,m)+'.'];
  if(m===0&&d<60)st.push(hm5(h,0)+' − '+d+' minutos: volte para a hora anterior: 60 − '+d+' = '+M+' → '+ok+'.');else if(d<=m)st.push('Minutos: '+m+' − '+d+' = '+M+'.');else if(d<60)st.push('Volte até a hora cheia '+hm5(h,0)+' ('+m+' min). Faltam '+(d-m)+' min: '+hm5(h,0)+' − '+(d-m)+' min = '+ok+'.');else st.push('Volte 1 hora ('+hm5(h-1,m)+') e depois mais '+(d-60)+' minutos: '+ok+'.');
  st.push('Confira somando: '+ok+' + '+dur5(d)+' = '+hm5(h,m)+'.');
  return {q:nm+' chegou em casa às '+hm5(h,m)+'. O caminho levou '+dur5(d)+'. A que horas '+nm+' saiu?',a:ok,o:erradas5(ok,[hm5(Math.floor((T+2*d)/60),(T+2*d)%60),hm5(H,(M+10)%60),hm5(H+1,M)],[hm5(H,(M+20)%60)]),s:st};},
 /* 6. minutos ↔ horas */
 function(){var c=r.p([['meia hora',30],['um quarto de hora',15],['1 hora e meia',90],['2 horas',120],['três quartos de hora',45],['1 hora e 15 minutos',75],['2 horas e meia',150],['3 horas',180]]);
  return {q:'Quantos minutos há em '+c[0]+'?',a:c[1]+' minutos',o:erradas5(c[1]+' minutos',[(c[1]===30?50:c[1]===15?25:c[1]===45?75:c[1]+(c[1]%60===30?20:40))+' minutos',(c[1]+15)+' minutos',(c[1]-5)+' minutos']),
  s:['1 hora = 60 minutos; meia hora = 30; um quarto de hora = 15.',c[0]+' = '+c[1]+' minutos.']};},
 function(){var t=r.p([70,80,90,100,110,120,130,140,150,75,105,135,160]),trap=Math.floor(t/100)*60+t%100;
  return {q:t+' minutos são quanto tempo em horas e minutos?',a:dur5(t),o:erradas5(dur5(t),[trap!==t?dur5(trap):dur5(t+30),dur5(t+10),dur5(t-10)],[dur5(t+20)]),
  s:['Tire 60 minutos de cada vez (cada 60 é 1 hora).',(t>=120?t+' − 120 = '+(t-120)+' → sobram '+(t-120)+' minutos depois de 2 horas.':t+' − 60 = '+(t-60)+' → sobram '+(t-60)+' minutos depois de 1 hora.'),'Resposta: '+dur5(t)+'.']};},
 /* 7. digital → como falamos */
 function(){var h=r.i(13,23),m=r.p([0,15,30,45]),ok=fala5(h,m),x=h-12,sf=m===0?'':m===30?' e meia':' e '+m;
  return {q:'O relógio digital mostra '+hm5(h,m)+'. Como falamos esse horário?',a:ok,o:erradas5(ok,[h12(h-10)+sf+' '+per5(h),h12(x+1)+sf+' '+per5(h),h12(x)+sf+' da manhã'],[h12(x+2)+sf+' '+per5(h)]),
  s:['Depois do meio-dia, tire 12 da hora: '+h+' − 12 = '+x+'.',h<18?'Entre 12:00 e 17:59 é tarde.':'Das 18:00 até 23:59 é noite.','Fala-se: '+ok+'.']};},
 /* 8. como falamos → digital */
 function(){var h=r.i(13,22),m=r.p([0,15,30,45]),ok=hm5(h,m),x=h-12;
  return {q:'Qual destes é o horário “'+fala5(h,m)+'” no relógio digital?',a:ok,o:erradas5(ok,[hm5(x,m),hm5(x+10,m),hm5(h,m===30?50:m===0?30:m+5)]),
  s:['À tarde e à noite, some 12 à hora: '+x+' + 12 = '+h+'.',m===30?'“E meia” = 30 minutos.':m===0?'Hora cheia: minutos 00.':'“E '+m+'” = '+m+' minutos.','No digital: '+ok+'.']};},
 /* 9. ponteiro grande → minutos */
 function(){var k=r.i(1,11);
  return {q:'O ponteiro grande (dos minutos) está apontando para o número '+k+'. Quantos minutos isso marca?',a:(k*5)+' minutos',o:erradas5((k*5)+' minutos',[k+' minutos',(k*10)+' minutos',(k*5+5)+' minutos'],[(k*5+10)+' minutos']),
  s:['Cada número do relógio vale 5 minutos.',k+' × 5 = '+(k*5)+' minutos.']};},
 /* 10. relógio de ponteiros + quanto falta */
 function(){var h=r.i(1,11),k=r.i(6,11),m=k*5,f=60-m;
  return {q:relogio5(h,m)+'Quanto tempo falta para dar '+(h+1)+' horas em ponto?',a:f+' minutos',o:erradas5(f+' minutos',[m+' minutos',(100-m)+' minutos',(12-k)+' minutos'],[(f+5)+' minutos']),
  s:['O ponteiro grande está no '+k+': '+k+' × 5 = '+m+' minutos. São '+h+':'+pad2(m)+'.','Para chegar no 12 (hora cheia): 60 − '+m+' = '+f+' minutos. Ou conte de 5 em 5 do '+k+' até o 12.']};},
 /* 11. a que horas termina (rotina) */
 function(){var ats=r.p([['A aula de reforço',1],['O treino de futebol',0],['A aula de natação',0],['O culto',0],['A consulta no dentista',0]]),h=r.i(8,20),m=r.p([0,15,30,45]),d=r.p([30,45,60,90,120]),T=h*60+m+d,ok=hm5(Math.floor(T/60),T%60),soma=m+d%60;
  return {q:ats[0]+' começa às '+hm5(h,m)+' e dura '+dur5(d)+'. A que horas termina?',a:ok,o:erradas5(ok,[soma>=60?(h+Math.floor(d/60))+':'+soma:hm5(Math.floor(T/60)+1,T%60),hm5(Math.floor(T/60),(T%60+30)%60),hm5(h+Math.floor(d/60),m)],[hm5(Math.floor(T/60),(T%60+15)%60),hm5(Math.floor(T/60)-1,T%60),hm5(Math.floor(T/60),(T%60+45)%60)]),
  s:[(d<60?dur5(d)+' = só minutos: a hora fica igual.':dur5(d)+' = '+Math.floor(d/60)+' hora'+(d>=120?'s':'')+' e '+(d%60)+' minutos.'),'Horas: '+h+' + '+Math.floor(d/60)+' = '+(h+Math.floor(d/60))+'. Minutos: '+m+' + '+(d%60)+' = '+soma+(soma>=60?' → passou de 60: tire 60 e suba 1 hora.':'.'),'Termina às '+ok+'.']};}
 ]);});

/* 10c. Horas: treino do básico (assunto separado para não embaralhar os acertos já salvos em 5-horas) */
var ROTINA5=[['acorda',6,[0,15,30]],['vai para a escola',7,[0,10,20]],['almoça',12,[0,15,30]],['faz a tarefa',14,[0,20,30]],['brinca no parque',16,[0,15,30]],['toma banho',18,[0,10,30]],['janta',19,[0,15,30]],['vai dormir',21,[0,15,30]]];
topic5('5-horas-basico','Horas: treino do básico','Grandezas e medidas','horas minutos relógio ponteiro hora cheia meia hora básico treino antes depois rotina manhã tarde noite tempo',
`<h3>Os dois ponteiros</h3>`+relogio5(3,0,170)+`<ul><li>O <b style="color:#C0392B">pequeno</b> mostra a <b>hora</b>.</li><li>O <b style="color:#1F6FEB">grande</b> mostra os <b>minutos</b>.</li></ul><div class="ex">O grande está no 12 → minutos 00. O pequeno está no 3 → <b>3 horas em ponto (3:00)</b>.</div>
<h3>Os minutos: conte de 5 em 5</h3><p>Do 12 até o 1 são 5 minutos. Até o 2 são 10. Até o 3 são 15… A volta inteira tem <b>60 minutos = 1 hora</b>.</p>
<div class="ex">Grande no <b>3</b> → 15 minutos<br>Grande no <b>6</b> → 30 minutos (e meia)<br>Grande no <b>9</b> → 45 minutos</div>
<h3>Meia hora</h3>`+relogio5(4,30,170)+`<div class="ex">O grande está no 6 → 30 minutos. O pequeno já passou do 4 → <b>4 e meia (4:30)</b>.</div>
<h3>Antes e depois</h3><p>Para andar <b>1 hora</b>, mude só a hora. Os minutos ficam iguais.</p><div class="ex">Agora são 14:20. Daqui a 1 hora: <b>15:20</b>. Há 1 hora: <b>13:20</b>.</div>
<h3>Manhã, tarde e noite</h3><p>Depois do meio-dia, o relógio digital continua: 13, 14, 15… Para passar para o digital, <b>some 12</b>.</p><div class="ex">3 horas da tarde → 3 + 12 = <b>15:00</b> &nbsp; 8 horas da noite → 8 + 12 = <b>20:00</b></div>`,
function(r,i){return mixHoras5(r,i,[
 /* 1. hora em ponto no relógio */
 function(){var h=r.i(1,11),ok=h+':00';
  return {q:relogio5(h,0)+'O ponteiro grande está no 12. Que horas são?',a:ok,o:erradas5(ok,['12:'+pad2(h*5),(h+1)+':00',h+':12']),s:['Ponteiro grande no 12: são 00 minutos, hora em ponto.','Ponteiro pequeno no '+h+': '+(h===1?'é 1 hora':'são '+h+' horas')+'.','O relógio marca '+ok+'.']};},
 /* 2. meia hora no relógio */
 function(){var h=r.i(1,11),ok=h+' e meia';
  return {q:relogio5(h,30)+'Como falamos a hora que este relógio marca?',a:ok,o:erradas5(ok,[(h+1)+' e meia',h+' e 6',h+' em ponto']),s:['Ponteiro grande no 6: 6 × 5 = 30 minutos, que é meia hora.','O pequeno já passou do '+h+' e ainda não chegou no '+(h+1)+': a hora é '+h+'.','Falamos: '+ok+' ('+h+':30).']};},
 /* 3. quartos de hora no relógio */
 function(){var h=r.i(1,11),k=r.p([3,9]),m=k*5,ok=h+':'+pad2(m);
  return {q:relogio5(h,m)+'O ponteiro grande está no '+k+'. Que horas são?',a:ok,o:erradas5(ok,[h+':'+pad2(k),(h+1)+':'+pad2(m),h+':'+pad2(60-m)]),s:['Conte de 5 em 5 até o '+k+': '+k+' × 5 = '+m+' minutos.','O pequeno já passou do '+h+' e ainda não chegou no '+(h+1)+': a hora é '+h+'.','O relógio marca '+ok+'.']};},
 /* 4. minutos → número do ponteiro grande */
 function(){var k=r.i(1,11),h=r.i(1,11),m=k*5,ok='No '+k;
  return {q:'O relógio marca '+h+':'+pad2(m)+'. Em qual número está o ponteiro grande (dos minutos)?',a:ok,o:erradas5(ok,['No '+(k%12+1),'No '+(k===1?12:k-1),'No '+((k+5)%12+1)]),s:['Cada número do relógio vale 5 minutos.','Quantos “5” cabem em '+m+'? '+m+' ÷ 5 = '+k+'.','O ponteiro grande está no '+k+'.']};},
 /* 5. onde fica o ponteiro pequeno */
 function(){var h=r.i(1,11),ok='No '+h;
  return {q:(h===1?'É 1 hora':'São '+h+' horas')+' em ponto. Em qual número está o ponteiro pequeno (das horas)?',a:ok,o:erradas5(ok,['No 12','No '+(h+1),'No '+(h===1?6:h-1)],['No 6','No 3']),s:['O ponteiro pequeno mostra a hora.','Hora '+h+' em ponto: ele aponta certinho para o '+h+'. O grande é que fica no 12.']};},
 /* 6. para que serve cada ponteiro / quantos cabem */
 function(){var c=r.p([['O que o ponteiro pequeno do relógio mostra?','As horas',['Os minutos','Os segundos','Os dias'],'O ponteiro pequeno anda devagar: ele mostra as horas.'],['O que o ponteiro grande do relógio mostra?','Os minutos',['As horas','Os dias','As semanas'],'O ponteiro grande mostra os minutos: cada número vale 5.'],['Quantos minutos tem 1 hora?','60 minutos',['100 minutos','30 minutos','12 minutos'],'O ponteiro grande dá uma volta inteira: 12 números × 5 = 60 minutos.'],['Quantas horas tem 1 dia inteiro?','24 horas',['12 horas','60 horas','10 horas'],'O relógio de ponteiros dá 2 voltas por dia: 12 + 12 = 24 horas.'],['Quantos minutos tem meia hora?','30 minutos',['50 minutos','15 minutos','60 minutos'],'Meia hora é a metade de 60: 60 ÷ 2 = 30 minutos.']]);
  return {q:c[0],a:c[1],o:c[2],s:[c[3],'Resposta: '+c[1]+'.']};},
 /* 7. sequência de 5 em 5 */
 function(){var a=r.i(1,8)*5,k=r.i(1,3),L=[0,1,2,3,4].map(function(x){return a+5*x;}),v=L[k],ok=String(v);
  return {q:'Conte os minutos de 5 em 5 e complete: '+L.map(function(x,j){return j===k?'<b>?</b>':x;}).join(', ')+'.',a:ok,o:erradas5(ok,[String(v+1),String(v-1),String(v+10)]),s:['De um número para o outro, some 5.',L[k-1]+' + 5 = '+v+'.']};},
 /* 8. completar 1 hora */
 function(){var m=r.p([10,15,20,25,30,35,40,45,50,55]),f=60-m,ok=f+' minutos',nm=r.p(NOMES5);
  return {q:nm+' vai estudar 1 hora. Já estudou '+m+' minutos. Quantos minutos faltam?',a:ok,o:erradas5(ok,[(100-m)+' minutos',(f+10)+' minutos',(f+5)+' minutos'],[(f+15)+' minutos']),s:['1 hora = 60 minutos.','60 − '+m+' = '+f+' minutos.']};},
 /* 9. daqui a 1, 2 ou 3 horas inteiras */
 function(){var h=r.i(7,19),m=r.p([0,10,15,20,30,40,45,50]),d=r.i(1,3),ok=hm5(h+d,m);
  return {q:'Agora são '+hm5(h,m)+'. Que horas serão daqui a '+dur5(d*60)+'?',a:ok,o:erradas5(ok,[hm5(h-d,m),hm5(h+d+1,m),hm5(h,(m+d*10)%60)],[hm5(h+d,(m+5)%60)]),s:['São horas inteiras: os minutos não mudam ('+pad2(m)+').','Some só a hora: '+h+' + '+d+' = '+(h+d)+'.','Serão '+ok+'.']};},
 /* 10. há 1 ou 2 horas */
 function(){var h=r.i(9,21),m=r.p([0,10,15,20,30,40,45,50]),d=r.i(1,2),ok=hm5(h-d,m);
  return {q:'Agora são '+hm5(h,m)+'. Que horas eram há '+dur5(d*60)+'?',a:ok,o:erradas5(ok,[hm5(h+d,m),hm5(h-d-1,m),hm5(h,(m+30)%60)],[hm5(h-d,(m+5)%60)]),s:['“Há '+dur5(d*60)+'” é voltar no tempo. Os minutos não mudam ('+pad2(m)+').','Tire só da hora: '+h+' − '+d+' = '+(h-d)+'.','Eram '+ok+'.']};},
 /* 11. meia hora depois */
 function(){var h=r.i(7,20),m=r.p([0,30]),T=h*60+m+30,ok=hmT5(T);
  return {q:'O desenho começou às '+hm5(h,m)+' e durou meia hora. A que horas acabou?',a:ok,o:erradas5(ok,[m?hm5(h,60):hm5(h+1,0),hmT5(T+30),hm5(h,m?0:50)],[hmT5(T+60),hmT5(T-10)]),s:['Meia hora = 30 minutos.',m?'30 + 30 = 60 minutos, que é 1 hora inteira: a hora sobe para '+(h+1)+' e os minutos voltam para 00.':'00 + 30 = 30 minutos. A hora continua '+h+'.','Acabou às '+ok+'.']};},
 /* 12. qual é o mais cedo / mais tarde */
 function(){var h=r.i(7,17),L=[h*60+r.p([5,10,15]),h*60+r.p([40,45,50]),(h+1)*60+r.p([0,20,30]),(h+3)*60+r.p([5,10,25])],cedo=r.f()<0.5,x=cedo?L[0]:L[3],ok=hmT5(x);
  return {q:'Qual destes horários do mesmo dia vem '+(cedo?'primeiro (é o mais cedo)':'por último (é o mais tarde)')+'? '+r.sh(L).map(hmT5).join(' · '),a:ok,o:erradas5(ok,L.map(hmT5)),s:['Compare primeiro as horas. Se forem iguais, compare os minutos.','Em ordem: '+L.map(hmT5).join(' → ')+'.','Resposta: '+ok+'.']};},
 /* 13. manhã, tarde, noite ou madrugada */
 function(){var h=r.p([2,3,4,7,8,9,10,14,15,16,17,19,20,21,22]),P={'da madrugada':'Madrugada','da manhã':'Manhã','da tarde':'Tarde','da noite':'Noite'},ok=P[per5(h)];
  return {q:'O relógio digital mostra '+hm5(h,r.p([0,10,30]))+'. Que parte do dia é?',a:ok,o:erradas5(ok,['Madrugada','Manhã','Tarde','Noite']),s:['00:00 às 4:59 madrugada · 5:00 às 11:59 manhã · 12:00 às 17:59 tarde · 18:00 às 23:59 noite.','A hora é '+h+': '+ok.toLowerCase()+'.']};},
 /* 14. some 12 */
 function(){var x=r.i(1,10),h=x+12,ok=hm5(h,0);
  return {q:'Como o relógio digital mostra “'+x+' hora'+(x>1?'s':'')+' '+per5(h)+'”?',a:ok,o:erradas5(ok,[hm5(x,0),hm5(x+10,0),hm5(h+1,0)]),s:['À tarde e à noite, some 12.',x+' + 12 = '+h+'.','No digital: '+ok+'.']};},
 /* 15. minutos que passaram dentro da mesma hora */
 function(){var h=r.i(7,20),a=r.p([5,10,15,20]),d=r.p([10,15,20,25,30]),ok=d+' minutos',nm=r.p(NOMES5);
  return {q:nm+' começou o lanche às '+hm5(h,a)+' e terminou às '+hm5(h,a+d)+'. Quantos minutos demorou?',a:ok,o:erradas5(ok,[(a+d)+' minutos',(d+10)+' minutos',(d+5)+' minutos'],[(d+15)+' minutos']),s:['A hora é a mesma ('+h+'), então olhe só os minutos.',(a+d)+' − '+a+' = '+d+' minutos.']};},
 /* 16. quanto dura de verdade */
 function(){var c=r.p([['escovar os dentes','2 minutos',['2 horas','2 dias','2 semanas']],['assistir a um filme no cinema','2 horas',['2 minutos','2 segundos','2 dias']],['dormir a noite inteira','9 horas',['9 minutos','9 segundos','9 dias']],['dar um espirro','1 segundo',['1 hora','1 dia','30 minutos']],['jogar uma partida de futebol inteira','90 minutos',['90 segundos','90 horas','90 dias']],['tomar banho','10 minutos',['10 horas','10 dias','10 semanas']]]);
  return {q:'Quanto tempo, mais ou menos, leva para '+c[0]+'?',a:c[1],o:c[2],s:['Segundo é bem rapidinho, minuto é curto, hora é mais longa e dia é muito mais.','O que faz sentido é '+c[1]+'.']};},
 /* 17. ler a rotina */
 function(){var nm=r.p(NOMES5),k=r.i(0,5),L=[0,1,2].map(function(j){var x=ROTINA5[k+j];return [x[0],hm5(x[1],r.p(x[2]))];}),j=r.i(0,1),ok=L[j+1][0],out=ROTINA5.map(function(x){return x[0];}).filter(function(x){return x!==L[j][0]&&x!==L[j+1][0]&&x!==L[2][0];});
  function M(s){return s.charAt(0).toUpperCase()+s.slice(1);}
  return {q:'Rotina de '+nm+':<br>'+L.map(function(x){return '<b>'+x[1]+'</b> '+x[0];}).join('<br>')+'<br>O que '+nm+' faz logo depois das '+L[j][1]+'?',a:M(ok),o:erradas5(M(ok),(j===0?[M(L[2][0])]:[M(L[0][0])]).concat(r.sh(out.filter(function(x){return x!==L[0][0];})).map(M))),s:['Ache '+L[j][1]+' na rotina: nessa hora '+nm+' '+L[j][0]+'.','O próximo horário é '+L[j+1][1]+': '+ok+'.']};},
 /* 18. quem demorou mais: 1 hora x minutos */
 function(){var N=r.sh(NOMES5),m=r.p([40,45,50,55,70,75,80,90]),mais=m>60,ok=mais?N[1]:N[0];
  return {q:N[0]+' leu durante 1 hora. '+N[1]+' leu durante '+m+' minutos. Quem leu por mais tempo?',a:ok,o:[mais?N[0]:N[1],'Os dois leram o mesmo tempo'],s:['Deixe tudo em minutos: 1 hora = 60 minutos.','Compare 60 e '+m+': o maior é '+Math.max(60,m)+'.',ok+' leu por mais tempo.']};},
 /* 19. relógio + 1 hora */
 function(){var h=r.i(1,10),k=r.i(1,11),m=k*5,ok=(h+1)+':'+pad2(m);
  return {q:relogio5(h,m)+'Que horas este relógio vai marcar daqui a 1 hora?',a:ok,o:erradas5(ok,[h+':'+pad2(m),(h+2)+':'+pad2(m),(h+1)+':'+pad2((m+5)%60)]),s:['Primeiro leia: agora são '+h+':'+pad2(m)+' (ponteiro grande no '+k+': '+k+' × 5 = '+m+').','Mais 1 hora: só a hora muda. '+h+' + 1 = '+(h+1)+'.','Vai marcar '+ok+'.']};},
 /* 20. poucos minutos depois, sem passar da hora */
 function(){var h=r.i(7,20),m=r.p([0,5,10,15,20,25,30]),d=r.p([5,10,15,20]),ok=hm5(h,m+d);
  return {q:'O ônibus passa às '+hm5(h,m)+', mas hoje atrasou '+d+' minutos. A que horas ele passou?',a:ok,o:erradas5(ok,[hmT5(h*60+m-d),hm5(h+1,m),hm5(h,m+d+5)],[hm5(h+1,m+d)]),s:['Atrasou: passou mais tarde. Some os minutos.',m+' + '+d+' = '+(m+d)+' minutos. Não chegou a 60, então a hora continua '+h+'.','Passou às '+ok+'.']};}
 ]);});

/* Revisão de horas: versão separada para manter as chaves das listas antigas. */
function listaHorasBasicoNova(seed){
 var facil=seed<=-1000000,r=R(hashStr(facil?'5-horas-basico/revisao2':'5-horas-basico/revisao1')+Math.abs(seed)*7919), vistos={}, out=[];
 var tipos=[
  function(){var h=r.i(8,19), k=r.i(0,3),m=facil?r.p([5,10,15,20,25]):r.i(5,24), a=['Desenho','Documentário','Notícias','Filme'], nomes=r.sh(a), inicio=h*60;
   return {q:'Programação:<br>'+nomes.map(function(x,j){return hmT5(inicio+30*j)+'–'+hmT5(inicio+30*(j+1))+': '+x;}).join('<br>')+'<br>O que passa às '+hmT5(inicio+30*k+m)+'?',a:nomes[k],o:nomes.filter(function(_,i){return i!==k;}),s:['Ache o intervalo que contém '+hmT5(inicio+30*k+m)+'.','Ele vai de '+hmT5(inicio+30*k)+' a '+hmT5(inicio+30*(k+1))+'.','O programa é '+nomes[k]+'.']};},
  function(){var a=r.sh(['Ler','Brincar','Pintar','Estudar']), h=r.i(7,10), t=[h*60,h*60+45,h*60+180,h*60+330], ordem=r.sh([0,1,2,3]), f=function(ix){return ix.map(function(i){return a[i];}).join(' → ');}, ok=f([0,1,2,3]);
   return {q:'Coloque as atividades em ordem, da primeira à última:<br>'+ordem.map(function(i){return a[i]+': '+hmT5(t[i]);}).join('<br>'),a:ok,o:[f([1,0,2,3]),f([0,2,1,3]),f([3,2,1,0])],s:['Compare horas e minutos de cada atividade.','Os horários em ordem são '+t.map(hmT5).join(', ')+'.',ok+'.']};},
  function(){var t=r.i(8,19)*60+r.p([0,10,20,30,40,50]),d=r.p([5,10,15,20]), ad=r.i(0,1),mostra=t+(ad?d:-d),ok=hmT5(t);
   return {q:'Um relógio está '+d+' minutos '+(ad?'adiantado':'atrasado')+' e marca '+hmT5(mostra)+'. Qual é a hora verdadeira?',a:ok,o:[hmT5(mostra),hmT5(mostra+(ad?d:-d)),hmT5(t+60)],s:['O relógio '+(ad?'mostra mais do que a hora real. Volte':'mostra menos do que a hora real. Avance')+' '+d+' minutos.',hmT5(mostra)+(ad?' − ':' + ')+d+' min = '+ok+'.']};},
  function(){var h=r.i(0,23),m=facil?r.p([60,70,80]):r.i(60,89),invalido=hm5(h,m),L=r.sh([invalido,hm5(h,facil?r.p([0,5,10,15]):r.i(0,19)),hm5(h,facil?r.p([20,25,30,35]):r.i(20,39)),hm5(h,facil?r.p([40,45,50,55]):r.i(40,59))]),nomes=['Relógio A','Relógio B','Relógio C','Relógio D'],ok=nomes[L.indexOf(invalido)];return {q:'Qual destes relógios digitais de 24 horas está com a hora escrita errada?<br>'+L.map(function(x,i){return nomes[i]+': '+x;}).join('<br>'),a:ok,o:nomes.filter(function(x){return x!==ok;}),s:['Os minutos de um relógio digital vão de 00 a 59.','Ao chegar a 60, começa outra hora.',ok+' mostra '+invalido+', com '+m+' minutos. Esse é o erro.']};},
  function(){var n=r.i(2,5),d=r.p([10,15,20]),total=n*d;return {q:'Uma oficina tem '+total+' minutos livres. Cada atividade ocupa '+d+' minutos. Quantas atividades completas cabem, sem pausa?',a:String(n),o:[String(n+1),String(n-1),String(total)],s:['Divida o tempo disponível pelo tempo de cada atividade.',total+' ÷ '+d+' = '+n+'.','Cabem '+n+' atividades.']};},
  function(){var h=r.i(8,15),d=r.p(facil?[60,90]:[60,75,90,105]),pausa=r.p([5,10,15,20]),ok=d-pausa;return {q:'Uma aula das '+hmT5(h*60)+' às '+hmT5(h*60+d)+' tem '+pausa+' minutos de recreio. Quantos minutos são de estudo?',a:ok+' minutos',o:[d+' minutos',(d+pausa)+' minutos',pausa+' minutos'],s:['Do início ao fim passam '+d+' minutos.','Retire o recreio: '+d+' − '+pausa+' = '+ok+' minutos.']};},
  function(){var t=r.i(8,19)*60+r.p([0,10,20,30]),d=r.p(facil?[20,30,40,60]:[20,30,40,50,60,80]),ok=hmT5(t+d/2);return {q:'Qual horário fica exatamente no meio entre '+hmT5(t)+' e '+hmT5(t+d)+'?',a:ok,o:[hmT5(t),hmT5(t+d),hmT5(t+d/2+5)],s:['Entre os dois horários há '+d+' minutos.','Metade de '+d+' é '+(d/2)+' minutos.','Avance '+(d/2)+' minutos desde '+hmT5(t)+': '+ok+'.']};},
  function(){var dias=['segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado','domingo'],i=r.i(0,6),m=r.p([40,45,50,55]),d=60-m+r.p([5,10,15,20]),ok=dias[(i+1)%7];return {q:'São 23:'+pad2(m)+' de '+dias[i]+'. Daqui a '+d+' minutos, em que dia da semana estaremos?',a:ok,o:[dias[i],dias[(i+2)%7],dias[(i+6)%7]],s:['Faltam '+(60-m)+' minutos para a meia-noite.','O tempo avança '+d+' minutos, então passa da meia-noite.','Começa '+ok+'.']};},
  function(){var n=r.p(facil?[2,4]:[2,3,4,5]),d=r.p([10,15,20]),total=n*d,ok='1/'+n;return {q:'Um jogo dura '+total+' minutos e já passaram '+d+' minutos. Que fração do tempo total passou?',a:ok,o:['1/'+(n+1),'1/'+(n+2),n+'/1'],s:['Divida o tempo em '+n+' partes iguais de '+d+' minutos.','Já passou uma dessas partes.','A fração é '+ok+'.']};},
  function(){var a=r.sh(['Piano','Natação','Futebol','Leitura']),h=r.i(13,17),k=r.i(0,3),dias=['Segunda','Terça'],horas=[hm5(h,0),hm5(h+1,0)];return {q:'Agenda da semana:<br>'+dias.map(function(x,j){return x+': '+horas[0]+' '+a[j*2]+' · '+horas[1]+' '+a[j*2+1];}).join('<br>')+'<br>Qual atividade está marcada para '+dias[Math.floor(k/2)].toLowerCase()+' às '+horas[k%2]+'?',a:a[k],o:a.filter(function(_,i){return i!==k;}),s:['Ache o dia: '+dias[Math.floor(k/2)]+'.','Nessa linha, procure '+horas[k%2]+'.','A atividade é '+a[k]+'.']};}
 ];
 for(var rodada=0;rodada<2;rodada++) r.sh(tipos).forEach(function(gen){var g, tent=0;do{g=gen();tent++;}while(vistos[g.q]&&tent<100);vistos[g.q]=1;out.push(g);});
 return out;
}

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
