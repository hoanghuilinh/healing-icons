import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { L, NUA, nacMin, veNet } from "./v-shaped-arrow-down.mjs";
// ===== Cánh tay gập: nhánh trên (b) là bắp tay treo ở vai, nhánh dưới (a) là cẳng tay, chỗ gập là cùi chỏ =====
export const H = { d: [8.3333, 12], h: 180 };
const RAD = Math.PI / 180, s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1.");
/** Hai nhánh cong của một nét gập, liền một đường qua chóp. ma, mb: mở thêm mỗi nhánh (độ); ca, cb: nhánh cong dần từ gốc tới ngọn (độ, dương là ngọn oằn ra). Nhánh a nằm bên `h` cộng nửa góc. */
export const gap = ({ d: [x, y], h }) => ([ma, mb, ca, cb]) => {
  const nhanh = (k, m, c) => { const b = Math.abs(c) < 0.6 ? 0 : c * RAD, l = b ? (L * Math.sin(Math.abs(b) / 2)) / (Math.abs(b) / 2) : L, g = (h + 180 + k * (NUA + m + c / 2)) * RAD; return { p: `${s(x + l * Math.cos(g))} ${s(y + l * Math.sin(g))}`, r: b && s(L / Math.abs(b)), q: k * b > 0 ? 1 : 0 }; };
  const A = nhanh(1, ma, ca), B = nhanh(-1, mb, cb), di = (N, q) => (N.r ? `A${N.r} ${N.r} 0 0 ${q} ` : "L");
  return `M${B.p}${di(B, 1 - B.q)}${s(x)} ${s(y)}${di(A, A.q)}${A.p}`;
};
/** mui: mốc cả cánh tay (tx, ty, r quanh chóp); nhip: mốc gập từng nhánh (ma, mb, ca, cb; m, c là chung cho cả hai). Cả nét do `c` mang, mỗi độ gập một dáng. */
export const gapTay = (dur, hinh, mui, nhip, nac = [1.2, 1.2, 1.8, 1.8]) => {
  const f = ["ma", "mb", "ca", "cb"].map((k) => doc("tx", nhip[k] ?? nhip[k[0]], dur)), o = hinh.d.join(" "), F = dangNe(dur, "v", nacMin(dur, f, nac, [0.5, 0.5, 0.8, 0.8]), [0.1, 0.1, 0.1, 0.1], { o, up: "c", tranh: Object.values(mui) });
  return { spec: spec(dur, { c: { o, ...mui }, ...F.bp }, { tron: true }), ve: veNet(F, gap(hinh)) };
};
export default {
  y: "Thúc cùi chỏ: cánh tay gập kéo khuỷu lùi lại, cẳng tay duỗi ra, rồi khuỷu hất chéo lên thúc mạnh sang trái, cẳng tay gập sập sát vào bắp tay, khựng lại ở đích một nhịp, rồi tay buông lỏng đu về",
  ...gapTay(840, H, {
    tx: "150S 1.3, 185L 1.3, 325S -4.6, 385O -5, 440L -5, 640S .4, 790G 0", ty: "150S .6, 185L .6, 325S -1.3, 440L -1.3, 660S .25, 800G 0",
  }, {
    mb: "150S 7, 185L 7, 335S -17, 440L -17, 660S 3, 800G 0", ma: "150S 11, 190L 11, 345S -22, 385O -24, 440L -24, 650S 5, 800G 0",
    ca: "190L 0, 280S 9, 370S -7, 460S 0, 560S -5, 700S 0", cb: "190L 0, 290S 4, 380S 0",
  }),
};
