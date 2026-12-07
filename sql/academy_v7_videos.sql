-- v7: vídeos por assunto, enviados pelo professor (arquivo no Storage, bucket privado "videos", ou link do YouTube/Drive)
create table if not exists academy.videos(
  id bigint generated always as identity primary key,
  titulo text not null,
  descricao text,
  disciplina text not null default 'Matemática' check (disciplina in ('Matemática','Português')),
  ano text,
  topic_id text,          -- assunto de Matemática
  assunto text,           -- nome do assunto (Português usa só este)
  para uuid references academy.profiles(id) on delete cascade, -- null = todos os alunos
  tipo text not null default 'arquivo' check (tipo in ('arquivo','link')),
  path text,              -- arquivo no bucket "videos"
  link text,              -- YouTube, Google Drive ou outro endereço
  nome_arquivo text,
  tamanho bigint,
  criado_por uuid default auth.uid(),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  check ((tipo = 'arquivo' and path is not null) or (tipo = 'link' and link is not null))
);
create index if not exists videos_topic_idx on academy.videos(topic_id);
create index if not exists videos_assunto_idx on academy.videos(disciplina, assunto);
create index if not exists videos_para_idx on academy.videos(para);

alter table academy.videos enable row level security;
drop policy if exists vd_sel on academy.videos;
create policy vd_sel on academy.videos for select to authenticated
  using (para is null or para = auth.uid() or academy.is_teacher());
-- envio, edição e exclusão passam pela rota /api/videos (chave de serviço), que confere se é o professor
grant select on academy.videos to authenticated;
grant all on academy.videos to service_role;
grant usage, select on all sequences in schema academy to authenticated, service_role;

-- bucket privado só para vídeo (a rota /api/videos também cria se não existir).
-- O tamanho máximo real é o limite global de upload do projeto (50 MB no plano grátis do Supabase).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('videos', 'videos', false, 524288000, array['video/mp4','video/quicktime','video/webm','video/3gpp','video/x-m4v'])
on conflict (id) do nothing;

notify pgrst, 'reload schema';
