-- 科普三不五時：開放訪客讀取觀看次數、讀寫留言。
-- 沿用已建立的 page_views、comments 與 increment_view，不更動既有資料。
-- 在 Supabase 後台的 SQL Editor 貼上整份執行，可重複執行。

begin;

-- 觀看次數：訪客只能讀，+1 一律透過 increment_view。
alter table public.page_views enable row level security;
drop policy if exists "kepu 可讀觀看次數" on public.page_views;
create policy "kepu 可讀觀看次數" on public.page_views
  for select to anon, authenticated using (true);
grant select on public.page_views to anon, authenticated;

-- increment_view 要以擁有者身分執行，訪客才能透過它寫入 page_views。
alter function public.increment_view(text) security definer;
alter function public.increment_view(text) set search_path = public, pg_temp;
grant execute on function public.increment_view(text) to anon, authenticated;

-- 留言：訪客可讀、可新增，不能修改或刪除。
alter table public.comments enable row level security;
drop policy if exists "kepu 可讀留言" on public.comments;
create policy "kepu 可讀留言" on public.comments
  for select to anon, authenticated using (true);
drop policy if exists "kepu 可新增留言" on public.comments;
create policy "kepu 可新增留言" on public.comments
  for insert to anon, authenticated with check (true);
grant select on public.comments to anon, authenticated;
-- 只能寫入這三欄，編號與時間由資料庫產生。
grant insert (slug, nickname, content) on public.comments to anon, authenticated;

-- 長度限制要放在資料庫，前端的限制可以被繞過。not valid 表示不檢查既有留言。
alter table public.comments drop constraint if exists kepu_comment_length;
alter table public.comments add constraint kepu_comment_length check (
  char_length(slug) between 1 and 100
  and char_length(btrim(nickname)) between 1 and 20
  and char_length(btrim(content)) between 1 and 500
) not valid;

create index if not exists kepu_comments_slug_created_at_idx
  on public.comments (slug, created_at desc, id desc);

commit;

-- 讓 API 立刻套用新的權限。
notify pgrst, 'reload schema';
