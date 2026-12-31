import { spec } from "./_td.mjs";
import goc, { doNgam } from "../ky/crosshairs-slash.mjs";
const DUR = 1000;
const { tren, duoi, vach, khe, khet, ...con } = doNgam(DUR, { a: 430, b: 530, khoa: [330, 425], co: 0.86, ra: 2.7, xoay: 24, giat: 1.3 }, "20L 0, 150G 30, 320S -42, 425G 4, 480G 0");
// Cả vòng ngắm đảo đi tìm mục tiêu (tx2, ty2 cộng thêm vào phần văng), vạch rút hẳn ra ngoài góc.
const di = { tx2: "70L 0, 195G -2.6, 330S 2.4, 420G 0", ty2: "70L 0, 195G 1.5, 330S -1.3, 420G 0" };
const xa = (k) => `90L 0, 230G ${2.6 * k}, 430L ${2.6 * k}, 515F 0`;
export default {
  y: "Vạch bay ra khỏi góc cho tâm ngắm liền lại, cả vòng ngắm đảo sang trái rồi sang phải tìm mục tiêu, về giữa co vào khoá lại, vạch lao xuống chém phập, nửa dưới văng xoay ra xa rồi khớp về",
  spec: spec(DUR, { ...con, khe, khet, tren: { ...tren, ...di }, duoi: { ...duoi, ...di }, vach: { ...vach, tx2: xa(1), ty2: xa(-1) } }, { tron: true }),
  ve: goc.ve,
};
