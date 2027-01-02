import { mang, AN } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { may } from "./sliders-2.mjs";
// ===== sliders-3: khoá tổ hợp. Ba vạch đứng là ba chốt; thẳng hàng ở giữa thì nối thành một then liền. =====
export const KHOA = may([{ k: "t", q: 5.6667, a: 3, b: 21, c: 8.3333, khe: 4 }, { k: "g", q: 12, a: 3, b: 21, c: 15.6667, khe: 4, phu: true }, { k: "d", q: 18.3333, a: 3, b: 21, c: 8.3333, khe: 4 }], { vach: true });
// Ba chốt nối nhau bằng đầu tròn nên chỗ nối hơi thắt: lúc thẳng hàng thì chêm hai miếng cho thành một then liền.
const CHEM = mang("chem", "M11 8.3333h2v1h-2ZM11 14.6667h2v1h-2Z", 1, AN);
export const VE = Object.fromEntries(Object.entries(KHOA.ve).map(([s, h]) => [s, h + CHEM]));
/** Miếng chêm hiện từ khung a tới khung b. */
export const chem = (a, b, them = {}) => ({ chem: { o: "12 12", op: k60(`${a}L 0, ${a + 0.06}L 1, ${b}L 1, ${b + 0.06}L 0`), ...them } });
/** Hai nửa ổ bật ra hai bên: đoạn trước rời then, hai đầu thanh nhô ra `xa`. */
const BAT = (xa, t = 0) => ({ dau: `${33 + t}L 0, ${37 + t}O ${-xa}, ${41 + t}L ${-xa}, ${47 + t}S 0`, cuoi: `${33 + t}L 0, ${37 + t}O ${xa}, ${41 + t}L ${xa}, ${47 + t}S 0`, ho: `${33 + t}L 0, ${37 + t}O 4, ${41 + t}L 4, ${47 + t}S 0` });
export default {
  y: "Khoá tổ hợp: chốt trên gạt sang phải tới nấc kêu tách, rồi chốt giữa gạt sang trái, chốt dưới gạt sang phải, ba chốt thẳng hàng nối thành một then liền thì ổ khoá bật mở, các thanh bung ra hai bên, rồi khép lại và ba chốt trượt về",
  spec: KHOA.chay(1000, {
    t: { di: "3S -.8, 4L -.8, 9S 4.2, 11S 3.6667, 43L 3.6667, 52S -.5, 59S 0", ...BAT(1.1), ray: { tx: "8L 0, 10O .7, 14S 0" } },
    g: { di: "11L 0, 14S .7, 15L .7, 20S -4.2, 22S -3.6667, 42L -3.6667, 51S .5, 58S 0", ...BAT(1.1), ray: { tx: "19L 0, 21O -.7, 25S 0" } },
    d: { di: "22L 0, 25S -.8, 26L -.8, 31S 4.2, 33S 3.6667, 41L 3.6667, 50S -.5, 57S 0", ...BAT(1.1) },
  }, undefined, chem(33, 41)),
  ve: VE,
};
