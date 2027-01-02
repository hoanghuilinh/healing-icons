// Nhà có dấu ở góc dưới phải (house-heart, house-lock): hình nghỉ hở vách phải và sàn để chừa chỗ cho dấu.
// Bản tự do nhà và dấu rời nhau nên vách, sàn mọc dài theo (mốc do `moc` ở _vien.mjs tính), nền tô dùng cả ngôi nhà, khoảng hở chỉ đi theo dấu.
// Hai đoạn viền còn thiếu: dùng thieuGiay(y, x) ở _giay.mjs (góc nhà trùng góc tờ giấy).
import { netThieu } from "./_vien.mjs";
const NEN = "M4.1933 7.9333L11.1933 2.6133C11.6707 2.2507 12.3307 2.2507 12.8067 2.6133L19.8067 7.9333C20.1387 8.1853 20.3333 8.5787 20.3333 8.9947V19C20.3333 20.4733 19.14 21.6667 17.6667 21.6667H6.3333C4.86 21.6667 3.6667 20.4733 3.6667 19V8.9947C3.6667 8.5773 3.8613 8.1853 4.1933 7.9333Z";
const KHOI = "M13.4121 1.8175C12.5777 1.1821 11.4226 1.1832 10.5884 1.8171L3.5887 7.1368C3.0079 7.5779 2.6667 8.2649 2.6667 8.9946V19C2.6667 21.0256 4.3077 22.6667 6.3333 22.6667H17.6667C19.6923 22.6667 21.3333 21.0256 21.3333 19V8.9946C21.3333 8.2667 20.9931 7.5786 20.4117 7.1371L13.4121 1.8175Z";
/** Hình bản tự do từ hình bản trong khung. cu, moi: bề rộng nét khoét quanh dấu ở bản trong khung và ở bản tự do. */
export const hinhNha = (ve, hai, cu, moi) => Object.fromEntries(Object.entries(ve).map(([st, s]) => {
  const k = s.replaceAll(`stroke-width="${cu}"`, `stroke-width="${moi}"`);
  if (st === "outline") return [st, netThieu(hai) + k];
  const day = k.replace(/(data-part="nha" style="fill[^>]*? d="|data-part="nha" fill="currentColor" d=")[^"]*/, `$1${st === "outline-duo" ? NEN : KHOI}`);
  return [st, st === "outline-duo" ? netThieu(hai) + day : day];
}));
