type EmbedMode = 'auto' | 'always' | 'never';

const cache = new Map<string, Promise<boolean>>();

/**
 * 瀏覽器不會告訴前端「iframe 被對方擋下」，所以在建置時先讀回應標頭判斷。
 * 判斷不了（逾時、連不上）就當作不能嵌入，改顯示按鈕卡片。
 */
async function allowsFraming(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, {
      headers: { 'Sec-Fetch-Dest': 'iframe', 'Sec-Fetch-Site': 'cross-site' },
      signal: AbortSignal.timeout(8000),
    });
    await response.body?.cancel();
    if (!response.ok) return false;

    // 標準規定：有 frame-ancestors 時，X-Frame-Options 會被忽略。
    const ancestors = [
      ...(response.headers.get('content-security-policy') ?? '').matchAll(
        /(?:^|[;,])\s*frame-ancestors\s+([^;,]*)/gi,
      ),
    ].map((match) => match[1].trim().split(/\s+/));
    if (ancestors.length > 0) {
      return ancestors.every((sources) => sources.includes('*') || sources.includes('https:'));
    }
    return !response.headers.has('x-frame-options');
  } catch {
    return false;
  }
}

export function canEmbed(url: string, mode: EmbedMode): Promise<boolean> {
  if (mode !== 'auto') return Promise.resolve(mode === 'always');
  let result = cache.get(url);
  if (!result) cache.set(url, (result = allowsFraming(url)));
  return result;
}
