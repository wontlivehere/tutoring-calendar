-- 방명록 테이블 + RLS. Supabase SQL Editor에서 한 번만 실행하세요.
create table public.messages (
  id         bigint generated always as identity primary key,
  name       text not null check (char_length(name) <= 20 and name ~ '\S'),
  content    text not null check (char_length(content) <= 500 and content ~ '\S'),
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;

-- 읽기 + 이름/내용 작성만 허용 (수정·삭제·작성시간 지정은 불가)
revoke all on public.messages from anon, authenticated;
grant select on public.messages to anon, authenticated;
grant insert (name, content) on public.messages to anon, authenticated;

create policy "누구나 읽기 가능"
  on public.messages for select
  to anon, authenticated
  using (true);

create policy "누구나 작성 가능"
  on public.messages for insert
  to anon, authenticated
  with check (true);
