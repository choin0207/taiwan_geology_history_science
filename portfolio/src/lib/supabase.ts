import { createClient } from '@supabase/supabase-js';

export interface Comment {
  id: number;
  nickname: string;
  content: string;
  created_at: string;
}

const url = import.meta.env.PUBLIC_SUPABASE_URL;
const key = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

// 訪客不需登入，關掉登入狀態保存可以少做 localStorage 讀寫與 token 更新。
const client =
  url && key
    ? createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
    : null;

function db() {
  if (!client) throw new Error('缺少 PUBLIC_SUPABASE_URL 或 PUBLIC_SUPABASE_ANON_KEY');
  return client;
}

export async function fetchViews(): Promise<Map<string, number>> {
  const { data, error } = await db().from('page_views').select('slug, views');
  if (error) throw error;
  return new Map(data.map((row) => [row.slug as string, Number(row.views)]));
}

export async function incrementView(slug: string): Promise<number> {
  // increment_view 只負責 +1、不回傳數字，所以完成後再讀一次最新值。
  const { error } = await db().rpc('increment_view', { page_slug: slug });
  if (error) throw error;
  const { data, error: readError } = await db()
    .from('page_views')
    .select('views')
    .eq('slug', slug)
    .single();
  if (readError) throw readError;
  return Number(data.views);
}

async function readComments<T>(columns: string, slug?: string): Promise<T[]> {
  const rows: T[] = [];
  const size = 1000; // Supabase 單次查詢的預設上限
  for (let from = 0; ; from += size) {
    let query = db().from('comments').select(columns);
    if (slug !== undefined) query = query.eq('slug', slug);
    const { data, error } = await query
      .order('created_at', { ascending: false })
      .order('id', { ascending: false })
      .range(from, from + size - 1);
    if (error) throw error;
    rows.push(...(data as T[]));
    if (data.length < size) return rows;
  }
}

export const fetchComments = (slug: string) =>
  readComments<Comment>('id, nickname, content, created_at', slug);

/** 所有作品的留言，新的在前。管理後台統計用。 */
export const fetchAllComments = () =>
  readComments<Comment & { slug: string }>('id, slug, nickname, content, created_at');

export async function addComment(slug: string, nickname: string, content: string): Promise<void> {
  const { error } = await db().from('comments').insert({ slug, nickname, content });
  if (error) throw error;
}
