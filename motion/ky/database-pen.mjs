import { spec, net, mang, AN } from "./_dung.mjs";
import { chia } from "./link-2-slash.mjs";
import { tru } from "./database-check.mjs";
import { diem } from "./database-minus.mjs";
import { truNe } from "./database-plus.mjs";
import { vietNet, theo } from "./pin-pen.mjs";
const BUT = "M18.3945 21.9389L22.6095 17.724C23.1301 17.2033 23.1301 16.3591 22.6095 15.8384L21.8284 15.0573C21.3077 14.5367 20.4635 14.5367 19.9428 15.0573L15.7279 19.2723L14.6668 23.0001L18.3945 21.9389Z";
const BUTT = "M23.1537 14.9663L22.9301 14.7427L22.7065 14.5191C21.8263 13.6369 20.2892 13.6376 19.4064 14.5184L15.1915 18.7332C15.084 18.8407 15.0027 18.9708 14.9532 19.114L13.7253 22.6752C13.6003 23.0372 13.6928 23.4381 13.9636 23.7083C14.1544 23.8991 14.4096 24.0012 14.6707 24.0012C14.78 24.0012 14.8901 23.9837 14.9968 23.9465L18.558 22.7188C18.7012 22.6693 18.8315 22.5879 18.9388 22.4805L23.1536 18.2657C23.5944 17.8249 23.8372 17.2391 23.8372 16.616C23.8372 15.9923 23.5945 15.4064 23.1537 14.9663Z";
const HINH = { day: "M3.6667 18.3333C3.6667 19.8673 6.8627 21.1317 10.988 21.3115", giua: "M3.6667 12C3.6667 13.6573 7.3973 15 12 15C12.8633 15 13.6959 14.9527 14.4785 14.8649", vach: "M20.3333 5.6667V10.6953" };
const VIEN = diem(BUTT).filter((_, i) => i % 8 === 0);
/** Bút viết cạnh trụ. B: kết quả của vietNet (đơn vị của pin-pen, ngòi ở đó lệch trái 1,3333 và cao hơn 0,3333); nang: bút và mực cao thêm bao nhiêu so với đáy; ty: ba tầng của trụ. */
export const butTru = (dur, B, ty, nang = 0) => {
  const but = { ...B.but, o: "14.6667 23", up: "tay" }, M = theo(dur, but);
  const hinh = (t) => { const m = M(t), v = B.thay(t); return [{ d: VIEN.map((p) => m(p)).map(([x, y]) => [x, y - nang]), r: 0 }, ...(v.length ? [{ d: v.map(([x, y]) => [x + 1.3333, y + 0.3333 - nang]), r: 1 }] : [])]; };
  return { ...truNe(dur, ty, HINH, hinh, 1.2), tay: { o: "14.6667 23", ty: `2L ${-nang}, ${dur - 2}L ${-nang}, ${dur - 1}L 0` }, but, muc: B.muc };
};
/** Bốn style; B, nang như trên. Khối mờ Fill Duo né cả bút lẫn nét mực, và giữ chỗ khuyết lúc nghỉ đi theo vành dưới. */
export const veBut = (B, nang = 0) => {
  const muc = B.net.replace(/([\d.]+) ([\d.]+)/g, (_, x, y) => `${(+x + 1.3333).toFixed(2)} ${(+y + 0.3333 - nang).toFixed(2)}`), lo = (p, d, w, them = 'fill="#000"') => `<path data-part="${p}" stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}" ${them}/>`;
  return tru({ giua: chia(HINH.giua), day: chia(HINH.day), ho: lo("day", BUTT, 4) + lo("but", BUTT, 4) + lo("muc", muc, 5, `fill="none" ${AN}`) }, (c, s) =>
    (s === "fill-duo" ? "" : net("vach", HINH.vach)) + net("muc", muc, 1, AN) + (/fill/.test(s) ? mang("but", BUTT, c) : (c === 1 ? mang("but", BUT, 2, 'opacity=".3"') : "") + net("but", BUT, c)));
};
const DUR = 920, NANG = 0.2, B = vietNet({ x: 12.4, rong: 5.7, cao: 0.8, song: 1.5, goc: [2, 38], T0: 160, T1: 530, dau: [[2, "L", -0.16, 0, 0], [100, "O", -0.5, -1.9, 3]], thu: [545, 625], ve: [[630, "L", 4.7, -1.8, -36], [785, "G", -0.8, 0, 1], [880, "G", -0.16, 0, 0], [DUR - 2, "L", -0.16, 0, 0], [DUR - 1, "L", 0, 0, 0]] });
export default {
  y: "Bút nhấc lên rồi viết một nét lượn dài dưới chân trụ, trụ được ghi thêm từng nấc: nhịp viết đầu nhún rồi đẩy vành giữa lên, nhịp sau đẩy tiếp mặt đĩa lên, bút nhấc về thì cả trụ đặt xuống như cũ",
  spec: spec(DUR, butTru(DUR, B, {
    dia: "165L 0, 230O .6, 335S -.7, 405S -.1, 510S -1.5, 560L -1.5, 690F .7, 810G 0", giua: "165L 0, 230O .5, 335S -1.2, 405S -.7, 510S -1.4, 560L -1.4, 690F .2, 810G 0", day: "165L 0, 230O .5, 335S -.2, 405S .4, 510S 0",
  }, NANG), { tron: true }),
  ve: veBut(B, NANG),
};
