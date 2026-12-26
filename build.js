const fs=require('fs'),crypto=require('crypto');
const conteudo=['core','t1','t1b','t2','t3','t3b','t3c','t9fig','t9','t9b','t5','teoria1','teoria2','teoria3','teoria4','teoria5','teoria6','didatica','pt_ex','aula_2612'].map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n');
const app=fs.readFileSync('src/app.js','utf8').replace('/*JOGOS*/',()=>fs.readFileSync('src/jogos.js','utf8')).replace('/*AULAS*/',()=>fs.readFileSync('src/aulas.js','utf8'));
const source=fs.readFileSync('src/shell.html','utf8').replace('/*CONTEUDO*/',()=>conteudo).replace('/*APP*/',()=>app);
const version=crypto.createHash('sha256').update(source).update(fs.readFileSync('sw.js')).digest('hex').slice(0,20);
const html=source.replace('__ACADEMY_BUILD_VERSION__',version);
fs.writeFileSync('index.html',html);
fs.writeFileSync('version.json',JSON.stringify({version})+'\n');
console.log('ok',html.length);
