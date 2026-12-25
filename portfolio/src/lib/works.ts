import { getCollection } from 'astro:content';

/** 網站上看得到的作品：排除已下架的。所有頁面都從這裡取，才不會漏掉。 */
export const publishedWorks = () => getCollection('works', ({ data }) => !data.hidden);
