import { spec, net, mang, mo } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
// Ngoặc nhọn là một chiếc lò xo đứng trên chân ngoặc: chỉ hai đoạn thẳng trên và dưới mũi nhọn co giãn, vai, mũi, chân giữ nguyên nên nét không đổi độ dày. Hai ngoặc cùng nhịp nên chung bộ phận.
const VAI = "M8.3333 3.6667H7C5.5267 3.6667 4.3333 4.86 4.3333 6.3333M15.6667 3.6667H17C18.4733 3.6667 19.6667 4.86 19.6667 6.3333", CHAN = "M8.3333 20.3333H7C5.5267 20.3333 4.3333 19.14 4.3333 17.6667M15.6667 20.3333H17C18.4733 20.3333 19.6667 19.14 19.6667 17.6667";
// Mũi nhọn cắt phẳng hai đầu; khúc chồng lên đoạn co giãn (để không hở sọc) hẹp hơn 0,08 mỗi bên cho mép không bị đậm hai lần.
const MUI = "M4.3333 14.1667C4.3333 12.9707 3.3627 12 2.1667 12C3.3627 12 4.3333 11.0293 4.3333 9.8333M19.6667 14.1667C19.6667 12.9707 20.6373 12 21.8333 12C20.6373 12 19.6667 11.0293 19.6667 9.8333";
const cot = (y, z) => [3.3333, 18.6667].map((x) => `M${x} ${y}h2V${z}h-2Z`).join("");
const TREN = cot(6.2333, 9.9333), DUOI = cot(14.0667, 17.7667), NOI = [3.4133, 18.7467].map((x) => `M${x} 8.8H${x + 1.84}V10.5H${x}ZM${x} 13.5H${x + 1.84}V15.2H${x}Z`).join("");
/** Lò xo: vai, mui, chan là độ dời (âm là lên) của ba phần cứng; hai đoạn thẳng nối theo. */
export const loXo = (dur, { vai, mui, chan }) => {
  const [V, M, C] = [vai, mui, chan].map((x) => doc("ty", x, dur)), doan = (a, A, b, B) => ({ o: `12 ${a}`, ty: ghi(A, dur), sy: ghi((t) => 1 + (B(t) - A(t)) / (b - a), dur) });
  return { vai: { o: "12 12", ty: vai }, mui: { o: "12 12", ty: mui }, chan: { o: "12 12", ty: chan }, tren: doan(6.3333, V, 9.8333, M), duoi: doan(14.1667, M, 17.6667, C) };
};
const ngoac = (c) => net("vai", VAI, c) + mang("tren", TREN, c) + net("mui", MUI, c).replace(/linecap="round"/, 'linecap="butt"') + mang("mui", NOI, c) + mang("duoi", DUOI, c) + net("chan", CHAN, c);
export const CHAM = [8.3333, 12, 15.6667];
export const cham = (c) => CHAM.map((x, i) => mang(`c${i + 1}`, `M${x} 15.3333a1 1 0 1 0 0 2a1 1 0 1 0 0-2`, c)).join("");
/** Bốn style: ngoặc và chấm. */
export const veNgoac = (n) => ({ outline: n(1) + cham(2), "outline-duo": n(1) + cham(1), fill: n(1) + cham(2), "fill-duo": mo(0.4, n(2)) + cham(1) });
const DUR = 860;
/** Chấm k bị hất từ lúc T, lên cao h ở lúc D, rơi chạm lúc C; ep: bẹp xuống khi lò xo nén. */
export const tung = (k, { ep = 130, T, D, C, h, x = 0 }) => ({
  o: `${CHAM[k]} 17.3333`,
  ty: `${T}L 0, ${D}O ${-h}, ${C}F 0`, ...(x ? { tx: `${T}L 0, ${D}O ${x}, ${C}L 0` } : {}),
  sy: `${ep}O .8, ${T}L .8, ${T + 50}O 1.2, ${D}G 1, ${C}F 1.14, ${C + 50}O .8, ${C + 170}G 1.04, ${C + 260}G 1`, sx: `${ep}O 1.12, ${T}L 1.12, ${T + 50}O .9, ${D}G 1, ${C}F .92, ${C + 50}O 1.14, ${C + 170}G .98, ${C + 260}G 1`,
});
export default {
  y: "Hai ngoặc nhọn nén xuống như lò xo đứng trên chân, mũi nhọn thụt theo, rồi bật giãn cao hơn cũ, hất cả hàng ba chấm văng lên, chấm giữa bay cao nhất và rơi sau cùng, chấm rơi xuống thì lò xo nhún thêm một nhịp nhẹ rồi yên",
  spec: spec(DUR, {
    ...loXo(DUR, {
      vai: "135S 2.4, 165L 2.4, 300O -2, 350L -2, 510G .1, 590O 1, 710G -.25, 810G 0",
      mui: "135S 1.2, 165L 1.2, 300O -1, 350L -1, 510G .05, 590O .5, 710G -.12, 810G 0",
      chan: "10L 0",
    }),
    c1: tung(0, { T: 175, D: 320, C: 480, h: 5.6 }), c2: tung(1, { T: 170, D: 335, C: 535, h: 7.4 }), c3: tung(2, { T: 175, D: 320, C: 480, h: 5.6 }),
  }, { tron: true }),
  ve: veNgoac(ngoac),
};
