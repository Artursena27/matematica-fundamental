// Vídeos por assunto: o professor envia arquivo (vai direto para o Storage) ou cola um link do YouTube/Drive.
// O aluno vê os vídeos que são para todos ou para ele.
const { URL_, SERVICE, json, readBody, faltaConfig, getUser, getRole, rest } = require('./_lib');
const { enviar } = require('./_push');
const BUCKET = 'videos';
const MAX = (+process.env.VIDEO_MAX_MB || 50) * 1024 * 1024; // limite global de upload do Supabase (grátis: 50 MB)
const EXT = { 'video/mp4': 'mp4', 'video/quicktime': 'mov', 'video/webm': 'webm', 'video/3gpp': '3gp', 'video/x-m4v': 'm4v' };
const PATH_OK = /^[0-9a-z-]+\.(mp4|mov|webm|3gp|m4v)$/;
const ANOS = ['4º ano', '5º ano', '6º ano', '7º ano', '8º ano', '9º ano'];

async function storage(path, method, body) {
  const r = await fetch(URL_() + '/storage/v1/' + path, {
    method, headers: { apikey: SERVICE(), Authorization: 'Bearer ' + SERVICE(), 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : (method === 'POST' ? '{}' : undefined)
  });
  const txt = await r.text(); let data = null; try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
  return { ok: r.ok, status: r.status, data };
}
let bucketOk = false;
async function garantirBucket() {
  if (bucketOk) return;
  const g = await storage('bucket/' + BUCKET, 'GET');
  if (!g.ok) await storage('bucket', 'POST', { id: BUCKET, name: BUCKET, public: false, file_size_limit: 524288000, allowed_mime_types: Object.keys(EXT) });
  bucketOk = true;
}
async function apagarArquivo(path) { if (path) await storage('object/' + BUCKET, 'DELETE', { prefixes: [path] }); }
function limpa(s, n) { s = String(s == null ? '' : s).trim(); return n ? s.slice(0, n) : s; }
function linkOk(s) { try { const u = new URL(s); return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : null; } catch (e) { return null; } }
const mb = (b) => Math.round(b / 1048576);

module.exports = async (req, res) => {
  try {
    if (req.method !== 'POST') return json(res, 405, { erro: 'Use POST' });
    const falta = faltaConfig(); if (falta.length) return json(res, 500, { erro: 'Configuração faltando na Vercel: ' + falta.join(', ') });
    const user = await getUser(req); if (!user) return json(res, 401, { erro: 'Faça login novamente.' });
    const role = await getRole(user.id); if (!role) return json(res, 403, { erro: 'Sem permissão.' });
    const prof = role === 'professor';
    const b = await readBody(req);

    if (b.acao === 'listar') {
      let q = 'videos?select=*&order=created_at.asc';
      if (!prof) q += '&or=(para.is.null,para.eq.' + encodeURIComponent(user.id) + ')';
      if (b.topic_id) q += '&topic_id=eq.' + encodeURIComponent(b.topic_id);
      if (b.disciplina) q += '&disciplina=eq.' + encodeURIComponent(b.disciplina);
      if (b.assunto) q += '&assunto=eq.' + encodeURIComponent(b.assunto);
      const r = await rest(q);
      if (!r.ok) return json(res, 500, { erro: /videos/.test(JSON.stringify(r.data)) ? 'A tabela de vídeos ainda não foi criada no Supabase (rode sql/academy_v7_videos.sql).' : 'Não consegui carregar os vídeos.' });
      const L = r.data || [];
      const paths = L.filter((v) => v.path).map((v) => v.path);
      if (paths.length) {
        const s = await storage('object/sign/' + BUCKET, 'POST', { expiresIn: 60 * 60 * 6, paths });
        const by = {}; (Array.isArray(s.data) ? s.data : []).forEach((x) => { if (x && x.signedURL) by[x.path] = URL_() + '/storage/v1' + x.signedURL; });
        L.forEach((v) => { if (v.path) v.url = by[v.path] || null; });
      }
      return json(res, 200, { videos: L, max: MAX });
    }

    if (!prof) return json(res, 403, { erro: 'Só o professor pode fazer isso.' });

    if (b.acao === 'preparar') {
      const tam = +b.tamanho || 0, ext = EXT[b.tipo_arquivo] || (/\.(mp4|mov|webm|3gp|m4v)$/i.exec(String(b.nome || '')) || [])[1];
      if (!ext) return json(res, 400, { erro: 'Escolha um vídeo MP4, MOV ou WEBM.' });
      if (tam > MAX) return json(res, 400, { erro: 'Esse vídeo tem ' + mb(tam) + ' MB e o limite de envio é ' + mb(MAX) + ' MB. Coloque no YouTube (pode ser "não listado") ou no Google Drive e cole o link.' });
      await garantirBucket();
      const path = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10) + '.' + String(ext).toLowerCase();
      const s = await storage('object/upload/sign/' + BUCKET + '/' + path, 'POST');
      if (!s.ok || !s.data || !s.data.url) return json(res, 500, { erro: 'Não consegui preparar o envio do vídeo.' });
      return json(res, 200, { path, uploadUrl: URL_() + '/storage/v1' + s.data.url });
    }

    if (b.acao === 'salvar') {
      const titulo = limpa(b.titulo, 120); if (!titulo) return json(res, 400, { erro: 'Dê um título ao vídeo.' });
      const disciplina = b.disciplina === 'Português' ? 'Português' : 'Matemática';
      const row = {
        titulo, descricao: limpa(b.descricao, 500) || null, disciplina,
        ano: ANOS.includes(String(b.ano || '')) ? String(b.ano) : null,
        topic_id: disciplina === 'Português' ? null : (limpa(b.topic_id, 80) || null),
        assunto: limpa(b.assunto, 180) || null,
        para: b.para || null, updated_at: new Date().toISOString()
      };
      if (!row.topic_id && !row.assunto) return json(res, 400, { erro: 'Escolha o assunto do vídeo.' });
      if (row.para && (await getRole(row.para)) !== 'aluno') return json(res, 400, { erro: 'Aluno não encontrado.' });
      if (b.link) {
        const l = linkOk(limpa(b.link, 600)); if (!l) return json(res, 400, { erro: 'Esse link não parece um endereço válido (comece com https://).' });
        Object.assign(row, { tipo: 'link', link: l, path: null, nome_arquivo: null, tamanho: null });
      } else if (b.path) {
        if (!PATH_OK.test(b.path)) return json(res, 400, { erro: 'Arquivo inválido.' });
        Object.assign(row, { tipo: 'arquivo', path: b.path, link: null, nome_arquivo: limpa(b.nome_arquivo, 200) || null, tamanho: +b.tamanho || null });
      }
      let r, antigo = null;
      if (b.id) {
        const cur = await rest('videos?select=path&id=eq.' + encodeURIComponent(b.id));
        if (!cur.ok || !cur.data.length) return json(res, 404, { erro: 'Vídeo não encontrado.' });
        if (row.tipo && cur.data[0].path && row.path !== cur.data[0].path) antigo = cur.data[0].path;
        r = await rest('videos?id=eq.' + encodeURIComponent(b.id), { method: 'PATCH', body: row });
      } else {
        if (!row.tipo) return json(res, 400, { erro: 'Escolha o arquivo do vídeo ou cole um link.' });
        row.criado_por = user.id;
        r = await rest('videos', { method: 'POST', body: row });
      }
      if (!r.ok) return json(res, 500, { erro: 'Não consegui salvar o vídeo.', detalhe: r.data });
      if (antigo) await apagarArquivo(antigo);
      const v = r.data[0];
      if (b.avisar && b.link_app) {
        let para = [];
        if (v.para) para = [v.para];
        else { const a = await rest('profiles?select=id,ano&role=eq.aluno'); para = (a.data || []).filter((x) => !v.ano || x.ano === v.ano).map((x) => x.id); }
        const t = (b.id ? 'Vídeo atualizado: ' : 'Novo vídeo: ') + v.titulo, tx = v.descricao ? v.descricao.slice(0, 140) : 'Toque para assistir.';
        const link = String(b.link_app).startsWith('#/') ? String(b.link_app).slice(0, 120) : '#/inicio';
        if (para.length) { await rest('avisos', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: para.map((id) => ({ para: id, titulo: t.slice(0, 80), texto: tx, link, tipo: 'video', criado_por: user.id })) }); await enviar(para, { titulo: t.slice(0, 80), texto: tx, link }); }
      }
      return json(res, 200, { ok: true, video: v });
    }

    if (b.acao === 'apagar') {
      const cur = await rest('videos?select=path&id=eq.' + encodeURIComponent(b.id));
      if (!cur.ok || !cur.data.length) return json(res, 404, { erro: 'Vídeo não encontrado.' });
      const d = await rest('videos?id=eq.' + encodeURIComponent(b.id), { method: 'DELETE' });
      if (!d.ok) return json(res, 500, { erro: 'Não consegui apagar.' });
      await apagarArquivo(cur.data[0].path);
      return json(res, 200, { ok: true });
    }

    // arquivo enviado mas o cadastro falhou: limpa para não sobrar lixo no Storage
    if (b.acao === 'descartar') { if (PATH_OK.test(String(b.path || ''))) { const usado = await rest('videos?select=id&path=eq.' + encodeURIComponent(b.path)); if (usado.ok && !usado.data.length) await apagarArquivo(b.path); } return json(res, 200, { ok: true }); }

    json(res, 400, { erro: 'Ação desconhecida.' });
  } catch (e) { json(res, 500, { erro: 'Falha nos vídeos: ' + e.message }); }
};
