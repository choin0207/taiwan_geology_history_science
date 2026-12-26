// 作品欄位的規則。建置檢查（content.config.ts）和管理後台共用，後台擋得住的錯誤才不會讓部署失敗。
export const SUMMARY_MIN = 10;
export const SUMMARY_MAX = 80;
export const TAGS_MAX = 4;
export const SLUG_MAX = 100; // 與資料庫 comments.slug 的長度限制一致
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
