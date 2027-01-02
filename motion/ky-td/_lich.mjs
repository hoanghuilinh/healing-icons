// Tờ lịch có dấu ở góc dưới phải (calendar-plus, calendar-xmark, calendar-clock, calendar-heart): hình nghỉ hở viền để chừa chỗ cho dấu.
// Bản tự do dấu và lịch rời nhau nên cạnh phải, cạnh đáy mọc dài theo; dấu về thì rút lại. Mốc do `moc` ở _vien.mjs tính.
import { netThieu } from "./_vien.mjs";
const cung = (a, b) => Array.from({ length: 7 }, (_, i) => { const g = ((a + ((b - a) * i) / 6) * Math.PI) / 180; return [18.3333 + 2.6667 * Math.cos(g), 18.3333 + 2.6667 * Math.sin(g)]; });
/** Hai đoạn viền còn thiếu: cạnh phải từ độ cao y đi xuống, cạnh đáy từ x đi sang, gặp nhau giữa góc bo. */
export const thieuLich = (y, x) => [[[21, y], ...cung(0, 45)], [[x, 21], ...cung(90, 45)]];
const TO = "M2 7.3333H22V18.3333a3.6667 3.6667 0 0 1-3.6667 3.6667H5.6667a3.6667 3.6667 0 0 1-3.6667-3.6667Z";
/** Hình bản tự do: thêm hai đoạn viền; Fill Duo đổi sang thân đủ, chỗ hở do mặt nạ đi theo dấu khoét. */
export const hinhLich = (ve, hai) => Object.fromEntries(Object.entries(ve).map(([s, h]) => [s, s === "fill-duo" ? h.replace(/(data-part="than"[^>]*? d=")[^"]*(" opacity="\.4")/, `$1${TO}$2`) : netThieu(hai) + h]));
