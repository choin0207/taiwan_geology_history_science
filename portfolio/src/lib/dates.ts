const day = new Intl.DateTimeFormat('zh-TW', { dateStyle: 'long', timeZone: 'UTC' });

// 作品日期只有年月日，固定用 UTC 解讀，避免建置主機時區讓日期差一天。
export const formatDay = (date: Date) => day.format(date);
