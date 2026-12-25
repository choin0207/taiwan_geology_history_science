import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TAGS } from './lib/tags';
import { SUMMARY_MAX, SUMMARY_MIN, TAGS_MAX } from './lib/work-rules';

const works = defineCollection({
  // 檔名就是網址代稱，也是 Supabase 裡的 slug，因此限制為小寫英數與連字號。
  loader: glob({ pattern: '**/[a-z0-9]*.md', base: './src/content/works' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      // 沒有外部網址時，作品頁就是完整文章，不顯示前往按鈕。
      url: z.url({ protocol: /^https?$/ }).optional(),
      date: z.coerce.date(),
      tags: z.array(z.enum(TAGS)).min(1).max(TAGS_MAX),
      summary: z.string().min(SUMMARY_MIN).max(SUMMARY_MAX),
      // auto：建置時檢查對方是否允許嵌入；always / never：手動指定。
      embed: z.enum(['auto', 'always', 'never']).default('auto'),
      // 站內播放的動畫，檔案放在 public/media/，這裡只寫檔名。
      video: z.string().regex(/^[a-z0-9-]+\.mp4$/).optional(),
      cover: image().optional(),
      // 封面的圖說，只有沒有外部網址的文章會顯示。
      coverCaption: z.string().optional(),
      // 下架：檔案留在 repo，但網站不產生頁面也不列出。
      hidden: z.boolean().default(false),
    }),
});

export const collections = { works };
