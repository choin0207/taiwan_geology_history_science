import { Document, parseDocument, Scalar, type YAMLSeq } from 'yaml';
import { TAGS } from '../tags';
import { SLUG_MAX, SLUG_PATTERN, SUMMARY_MAX, SUMMARY_MIN, TAGS_MAX } from '../work-rules';
import type { Change, Snapshot } from './github';

const WORKS = 'src/content/works';
const MEDIA = 'public/media';

export interface WorkFile {
  slug: string;
  path: string;
  sha: string;
  source: string;
  title: string;
  url: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  summary: string;
  body: string;
  hidden: boolean;
  coverCaption: string;
  cover?: string; // 相對於 portfolio/ 的路徑
  video?: string;
}

/** 後台表單可以改的欄位，其他欄位（embed、video 等）原封不動保留。 */
export type WorkInput = Pick<WorkFile, 'slug' | 'title' | 'url' | 'date' | 'tags' | 'summary' | 'body' | 'coverCaption'>;

export const workFilePath = (slug: string) => `${WORKS}/${slug}.md`;
export const slugOf = (path: string) =>
  path.startsWith(`${WORKS}/`) && path.endsWith('.md') ? path.slice(WORKS.length + 1, -3) : null;

function split(source: string) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/.exec(source);
  if (!match) throw new Error('檔案開頭缺少 --- 包住的欄位');
  return { doc: parseDocument(match[1]), body: match[2].trim() };
}

function join(doc: Document, body: string) {
  // lineWidth 0：不要自動折行；其餘設定讓輸出與手寫的格式一致。
  return `---\n${doc.toString({ lineWidth: 0, flowCollectionPadding: false })}---\n\n${body.trim()}\n`;
}

const localPath = (file: string) => `${WORKS}/${decodeURIComponent(file).replace(/^\.\//, '')}`;

/** 內文引用的同資料夾圖片，例如 ![說明](./圖.webp) */
const bodyImages = (body: string) =>
  [...body.matchAll(/!\[[^\]]*\]\(\s*<?(\.\/[^)\s>]+)/g)].map((match) => localPath(match[1]));

export function parseWork(path: string, sha: string, source: string): WorkFile {
  const { doc, body } = split(source);
  const data = doc.toJS() as Record<string, unknown>;
  const text = (key: string) => (data[key] == null ? '' : String(data[key]));
  return {
    slug: slugOf(path)!,
    path,
    sha,
    source,
    title: text('title'),
    url: text('url'),
    date: text('date').slice(0, 10),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    summary: text('summary'),
    body,
    hidden: data.hidden === true,
    coverCaption: text('coverCaption'),
    cover: data.cover ? localPath(text('cover')) : undefined,
    video: data.video ? `${MEDIA}/${text('video')}` : undefined,
  };
}

/** 檢查輸入，回傳要給使用者看的問題；空陣列代表可以儲存。 */
export function validate(input: WorkInput, files: Snapshot['files'], isNew: boolean): string[] {
  const problems: string[] = [];
  if (!input.title) problems.push('請填標題。');
  if (isNew) {
    if (!SLUG_PATTERN.test(input.slug) || input.slug.length > SLUG_MAX)
      problems.push('網址代稱只能用小寫英文、數字和連字號，例如 taiwan-faults。');
    else if (files.has(workFilePath(input.slug))) problems.push(`網址代稱「${input.slug}」已經有作品使用，請換一個。`);
  }
  if (input.url && !(/^https?:\/\//.test(input.url) && URL.canParse(input.url)))
    problems.push('作品網址要以 https:// 開頭。');
  const day = new Date(`${input.date}T00:00:00Z`);
  if (Number.isNaN(day.getTime())) problems.push('請選日期。');
  if (input.tags.length < 1 || input.tags.length > TAGS_MAX) problems.push(`請選 1 至 ${TAGS_MAX} 個分類。`);
  if (input.tags.some((tag) => !(TAGS as readonly string[]).includes(tag))) problems.push('有網站沒有的分類，請重新選。');
  if (input.summary.length < SUMMARY_MIN || input.summary.length > SUMMARY_MAX)
    problems.push(`摘要要 ${SUMMARY_MIN} 至 ${SUMMARY_MAX} 字，目前 ${input.summary.length} 字。`);
  if (!input.body) problems.push('請填導讀或文章內容。');
  for (const image of bodyImages(input.body))
    if (!files.has(image)) problems.push(`內文引用的圖片「${image.split('/').pop()}」不存在。`);
  return problems;
}

function quoted(value: string) {
  // 一律加引號，標題是「2026」或含冒號時才不會被當成其他格式。
  const scalar = new Scalar(value);
  scalar.type = Scalar.QUOTE_DOUBLE;
  return scalar;
}

export function serialize(input: WorkInput, original?: WorkFile, cover?: string): string {
  const doc = original ? split(original.source).doc : new Document({});
  const setText = (key: 'title' | 'summary' | 'coverCaption') => {
    if (original?.[key] === input[key]) return; // 沒改就維持原本的寫法
    if (input[key]) doc.set(key, quoted(input[key]));
    else doc.delete(key);
  };
  setText('title');
  if (input.url !== (original?.url ?? '')) {
    if (input.url) doc.set('url', input.url);
    else doc.delete('url');
  }
  if (input.date !== original?.date) doc.set('date', input.date);
  if (input.tags.join() !== original?.tags.join()) {
    const tags = doc.createNode(input.tags) as YAMLSeq;
    tags.flow = true;
    doc.set('tags', tags);
  }
  setText('summary');
  if (cover) doc.set('cover', `./${cover}`);
  setText('coverCaption');
  return join(doc, input.body);
}

export function setHidden(work: WorkFile, hidden: boolean): string {
  const { doc, body } = split(work.source);
  if (hidden) doc.set('hidden', true);
  else doc.delete('hidden');
  return join(doc, body);
}

const assetsOf = (work: WorkFile) =>
  [work.cover, work.video, ...bodyImages(work.body)].filter((path): path is string => path !== undefined);

/** 只刪確實存在、而且沒有其他作品在用的檔案。 */
export function unusedAssets(paths: string[], others: WorkFile[], files: Snapshot['files']): Change[] {
  const used = new Set(others.flatMap(assetsOf));
  return [...new Set(paths)]
    .filter((path) => files.has(path) && !used.has(path))
    .map((path) => ({ path, content: null }));
}

export const removalOf = (work: WorkFile, all: WorkFile[], files: Snapshot['files']): Change[] => [
  { path: work.path, content: null },
  ...unusedAssets(
    assetsOf(work),
    all.filter((other) => other !== work),
    files,
  ),
];
