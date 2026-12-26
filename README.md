# Matemática Academy

Plataforma de apoio às aulas de Matemática Academy, com painel do professor e do aluno, conteúdo por ano escolar, listas, progresso, materiais em PDF e financeiro.

- `index.html` é o site pronto (gerado).
- `src/` tem o conteúdo: `t1.js`/`t1b.js` (números), `t2.js` (álgebra), `t3.js` (geometria, medidas, estatística), `t9.js`/`t9b.js` (9º ano, capítulos 27 e 28) e `t5.js` (Matemática do 5º ano, teoria no próprio arquivo).
- Para regerar depois de editar: `node build.js`
- Para conferir os geradores de questões e os jogos: `node test.js`

## 9º ano: capítulos 27 e 28
São 11 assuntos do 9º ano, na área Geometria. Na busca do app, “capítulo 27” e “capítulo 28” mostram cada grupo.
- **Capítulo 27 — Geometria no plano cartesiano** (`src/t9.js`, ids `c27-*`): figuras, distância, ponto médio, perímetro e área, escalas.
- **Capítulo 28 — Volume de sólidos geométricos** (`src/t9b.js`, ids `c28-*`): prismas e pirâmides, unidades de volume, volume dos prismas, apótema, cilindro/cone/pirâmide, semelhança de sólidos.
- As figuras são desenhadas em `src/t9fig.js` (`g9Plano` para o plano cartesiano e uma função para cada sólido) e a teoria fica em `src/teoria6.js`.

## Planos de aula (professor e alunos liberados)
Em **Painel → Plano de aula** ficam as aulas prontas para dar na tela, separadas por tipo (hoje: **Aula individual → 26/12**, 3 horas, capítulos 27 e 28). No dia da aula, ela também aparece em destaque no Painel.
- `src/aulas.js` é o motor: roteiro com horários, relógio por bloco, quiz de nivelamento, plano cartesiano que se toca, resolução passo a passo, exercícios com correção, minissimulado com nota e fechamento.
- Cada aula é um arquivo só de conteúdo, como `src/aula_2612.js`. Para criar outra, copie esse arquivo, troque `id`, `data`, `titulo` e os `blocos`, e inclua o nome na lista de `build.js` e no fim de `test.js`.
- Liberar para um aluno: ponha em `alunos:[...]`, no arquivo da aula, o código que aparece no endereço da ficha dele (`#/aluno/CÓDIGO`). A aula aparece no Início dele, em “Aula com o professor”, sem relógio, intervalo nem notas do professor. O que ele abriu e a nota do minissimulado aparecem em Alunos → aluno → Atividade. Não escreva o nome do aluno no arquivo: o conteúdo do site é público.
- Vídeo dentro da aula: uma parte `{tipo:'video',min:0,dur:'8:05',yt:'ID do YouTube',t:'título'}` em qualquer ponto do bloco (normalmente no começo). O vídeo fica no YouTube como Não listado; o tempo dele não entra na soma do bloco. Todos os vídeos aparecem juntos na pastinha **Vídeos da aula**, no alto do roteiro.
- Relógio, respostas e notas ficam salvos só no aparelho usado na aula (não vão para o Supabase). O botão **Zerar esta aula** limpa tudo.
- `node test.js` confere se os minutos fecham, se cada gabarito é aceito pela correção e se a resolução chega na resposta.

## Jogos
Os joguinhos por assunto ficam em `src/jogos.js` (hoje: Gêneros curtos, do 5º ano), com mascote, estrelas e confete. O conteúdo do 4º ano foi retirado do app em dez/2026; o progresso antigo dos alunos continua guardado no banco.

## Materiais em PDF
O professor envia, edita (disciplina, ano, assunto, título, descrição e destinatário), troca o arquivo e apaga PDFs em **Painel → Materiais (PDF)**. Materiais antigos permanecem classificados como Matemática. Português funciona como catálogo de assuntos e apoio em PDF, sem progresso ou listas. Os alunos veem os materiais no Início, na tela **Materiais** e dentro de cada assunto.
- A tabela e o bucket são criados por `sql/academy_v3_materiais.sql`. Para a expansão de anos, disciplinas, responsável e mensalidade fixa, rode `sql/academy_v6_expansao.sql` no SQL Editor do Supabase (e depois `sql/academy_v6b_everton.sql`, com os dados do Everton).
- Os arquivos vão direto do navegador para o Storage (até 25 MB) e os alunos abrem por links temporários gerados em `api/materiais.js`.

## Financeiro
Cada aluno tem a aba **Financeiro** (Alunos → aluno → Financeiro): mensalidade fixa opcional (cada mês a partir da data de início aparece em "Mensalidades para lançar"; para mensalistas as aulas fixas não geram cobrança por aula), horário fixo, valor da hora, aulas da agenda para confirmar ("Dei a aula" / "Não teve"), aulas avulsas, pagamentos pendentes, marcar como pago e cobrar pelo WhatsApp. A tela **Painel → Financeiro** mostra o total a receber por aluno e a chave PIX. O aluno vê os pagamentos (só leitura) no Início e em Perfil → Meus pagamentos.
- Antes de usar, rode `sql/academy_v4_financeiro.sql` no SQL Editor do Supabase.

## Atividade do aluno
Aba **Atividade** em cada aluno: online agora / visto por último, avisos vistos (e quando) e linha do tempo do que o aluno abriu (app, assuntos, questões e respostas, listas, PDFs, pagamentos, Professor IA). O aluno é informado em Perfil → Privacidade. Registros apagados após 90 dias pelo agendador diário. SQL: `sql/academy_v5_atividade.sql`.

## Vídeos por assunto
Todo assunto (Matemática de todos os anos e Português) tem a aba **🎬 Vídeos**. O professor adiciona, edita e apaga vídeos ali: arquivo do celular/computador (até 50 MB, vai direto para o bucket privado `videos` do Storage) ou link do YouTube/Google Drive (aparece embutido no app). Pode mandar para todos ou para um aluno e avisar pelo sino. O aluno assiste dentro do app e isso aparece na aba Atividade. SQL: `sql/academy_v7_videos.sql`. Rota: `api/videos.js` (o limite de envio pode ser mudado com a variável `VIDEO_MAX_MB` se o plano do Supabase permitir arquivos maiores).

## Exercícios de Português (5º ano)
Cada assunto de Português tem a aba **✏️ Exercícios**, no mesmo quiz de Matemática (alternativas, tentar de novo ao errar, resolução passo a passo, “Com gabarito” e “Nova lista”). O banco escrito fica em `src/pt_ex.js` (`PT_EX`: enunciado, resposta, erradas e passo a passo). Em Gêneros curtos, cada lista mistura o banco com 8 questões geradas pelos joguinhos. O 5º ano tem também 6 assuntos de Português (`PT5`), com explicação na aba Aprender (`PT5_TEORIA`). Os acertos de primeira aparecem para o professor em Alunos → aluno → Progresso → “Exercícios de Português”.

## Aba Jogos e Tabuada Quiz
O aluno tem a aba **Jogos** no menu de baixo: **Quiz das contas**: Tabuada (×2 a ×10 ou misturada), Divisão exata (÷2 a ÷10 ou misturada), Soma e Subtração (fácil até 20, médio até 100, difícil até 1.000); 10 contas contra o relógio, passa sozinho para a próxima, cada erro soma +3s; cada modo tem 100 combinações fixas de contas e cada partida sorteia uma; recorde = menor tempo, salvo no aparelho; +1 XP por acerto e registro na aba Atividade e no relatório) e a lista de todos os joguinhos por assunto, com os do ano do aluno primeiro.

## Progresso do ano
A porcentagem geral do aluno (início do aluno, ficha e lista de alunos do professor) é a média de **todos** os assuntos do ano dele, de Matemática e Português, começados ou não (`progAno`).
