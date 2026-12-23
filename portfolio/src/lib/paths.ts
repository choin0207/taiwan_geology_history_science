const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const homePath = `${base}/`;
export const workPath = (slug: string) => `${base}/works/${slug}/`;
export const tagPath = (tag: string) => `${homePath}?tag=${encodeURIComponent(tag)}`;
export const assetPath = (file: string) => `${base}/${file}`;
