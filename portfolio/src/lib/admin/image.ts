const MAX_WIDTH = 1920;

const encode = (canvas: HTMLCanvasElement, type: string) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.86));

const toBase64 = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve((reader.result as string).split(',', 2)[1]);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });

/** 手機照片動輒數 MB，上傳前先縮小並轉檔。重新編碼也會去掉照片裡的拍攝地點等資訊。 */
export async function prepareCover(file: File): Promise<{ base64: string; extension: string }> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error('讀不到這張圖片，請改用 JPG、PNG 或 WebP。');
  }
  const canvas = document.createElement('canvas');
  const scale = Math.min(1, MAX_WIDTH / bitmap.width);
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext('2d')!;
  context.fillStyle = '#fff'; // JPEG 沒有透明，先鋪白底才不會變黑
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  // Safari 不會輸出 WebP，會默默改給 PNG，這時改用 JPEG。
  let blob = await encode(canvas, 'image/webp');
  if (blob?.type !== 'image/webp') blob = await encode(canvas, 'image/jpeg');
  if (!blob) throw new Error('圖片轉檔失敗，請換一張試試。');
  return { base64: await toBase64(blob), extension: blob.type === 'image/webp' ? 'webp' : 'jpg' };
}
