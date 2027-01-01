import { spec } from "./_dung.mjs";
import { doc, tach } from "../ky-td/_td.mjs";
import { khung } from "./file.mjs";
import { hinhGoc, tenRoiGoc, veRoiGoc } from "./arrow-from-corner-bottom-left.mjs";
import { VE as TRON } from "./arrow-from-corner-up-right.mjs";
// ===== Dùng chung cho arrow-to-corner-*: mũi tên chéo lao VÀO góc khung. Góc lấy từ hinhGoc (hai cạnh xoay quanh tâm cung bo), mũi tên đổi sang chỉ vào góc; tấm nền Outline Duo gắn chặt vào góc và xiên theo hai cạnh. =====
// Mũi tới góc lúc nghỉ hở 4,67 đơn vị mỗi trục; mui = 5,3 là sát góc (hở khoảng 0,9).
const DO = 180 / Math.PI, doi = (moc, k) => moc?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +(x * k).toFixed(3));
/** h, v: hướng mũi tên chỉ cũng là phía của góc (1 là phải, xuống). khuc: như hinhGoc. */
export const hinhVao = (h, v, { toi = 19, khuc } = {}) => { const H = hinhGoc(-h, -v, { toi, khuc }); return { ...H, ten: { ...H.ten, mui: [+(12 + (5 / 3) * h).toFixed(4), +(12 + (5 / 3) * v).toFixed(4)], huong: [h * Math.SQRT1_2, v * Math.SQRT1_2] } }; };
/** Như tenRoiGoc, trừ goc.di: dương là góc bị đẩy ra xa theo hướng mũi tên. */
export const tenVaoGoc = (dur, H, { ten, goc, tam, truc }) => {
  const o = tenRoiGoc(dur, H, { ten, tam, truc, goc: { ...goc, ...(goc.di ? { di: doi(goc.di, -1) } : {}) } }), f = Object.fromEntries(["khep", "ngangKhep", "docKhep"].map((k) => [k, goc[k] ? doc("tx", goc[k], dur) : () => 0])), hv = H.h * H.v;
  return { ...o, nen: khung(dur, H.tam.map((n) => +n.toFixed(4)).join(" "), "goc", (t) => { const a = (hv * (f.khep(t) + f.ngangKhep(t))) / DO, b = (-hv * (f.khep(t) + f.docKhep(t))) / DO; 
    // hai cạnh khép thì góc xa của tấm nền bị đẩy dài ra quá đuôi mũi tên: thu lại cho đường chéo giữ nguyên, hai mép sát góc vẫn nằm dưới nét
    const k = Math.min(1, Math.SQRT1_2 / Math.cos(Math.PI / 4 - (f.khep(t) + (f.ngangKhep(t) + f.docKhep(t)) / 2) / DO)), sx = (-7 / 3) * H.h * (1 - k), sy = (-7 / 3) * H.v * (1 - k);
    return { tx: sx * Math.cos(a) - sy * Math.sin(b), ty: sx * Math.sin(a) + sy * Math.cos(b), ...tach(k * Math.cos(a), k * Math.sin(a), -k * Math.sin(b), k * Math.cos(b)) };
  }) };
};
// ===== arrow-to-corner-bottom-left =====
export const HINH = hinhVao(-1, 1);
export const VE = {
  nen: TRON.nen,
  ten: [
  "m19.6267 2.96-8.2933 8.2933v-4.9333c0-.552-.448-1-1-1s-1 .448-1 1v7.3467c0 .552.448 1 1 1h7.3467c.552 0 1-.448 1-1s-.448-1-1-1h-4.9333L21.04 4.3733c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0Z",
  "M19.6267 2.96 11.3333 11.2533V6.32C11.3333 5.768 10.8853 5.32 10.3333 5.32 9.7813 5.32 9.3333 5.768 9.3333 6.32V13.6667C9.3333 14.2187 9.7813 14.6667 10.3333 14.6667H17.68C18.232 14.6667 18.68 14.2187 18.68 13.6667 18.68 13.1147 18.232 12.6667 17.68 12.6667H12.7467L21.04 4.3733C21.4307 3.9827 21.4307 3.3493 21.04 2.9587 20.6493 2.568 20.016 2.568 19.6253 2.9587L19.6267 2.96Z",
  ],
};
const DUR = 950;
export default {
  y: "Mũi tên nhích lùi rồi phóng thẳng vào góc gõ keng một cái và dội ngay ra, hai cạnh góc khung rung lên như hai nhánh âm thoa, xoè ra chụm vào nhỏ dần rồi im",
  spec: spec(DUR, tenVaoGoc(DUR, HINH, {
    ten: { mui: "150S -1.6, 180L -1.6, 285F 5.3, 300L 5.3, 440O -1.7, 640S .4, 800S 0", duoi: "150S .5, 185L .5, 300F 6.2, 310L 6.2, 470O -1.3, 660S .4, 810S 0", cup: "180L 0, 275F 7, 330O -6, 480S 0" },
    goc: { khep: "285L 0, 335O -9.5, 405S 11, 475S -8, 545S 6, 615S -4.2, 685S 2.8, 755S -1.5, 840S 0", di: "285L 0, 335O .3, 430S -.6, 540S 0" },
  }), { tron: true }),
  ve: veRoiGoc(HINH, VE),
};
