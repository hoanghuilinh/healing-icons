import { spec, net, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { khung } from "./file.mjs";
import { nhe } from "./download-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { boGoc } from "./merge-2.mjs";
// Thân là một nét liền chân - khuỷu - ngọn, mỗi khung hình một dáng; đầu mũi tên đi theo ngọn và nghiêng theo thân; nhánh rời trượt dọc đường chéo của nó.
// Lúc động đầu nét thân dừng trước chóp `lui` (0,4; ngọn chạy nhanh thì 1,3) để không bao giờ thò khỏi mũi.
const than = (lui) => ([tx, ty, kx, ky]) => { const P = [12 + tx, 2.3333 + ty], K = [12 + kx, 13.3333 + ky], l = Math.hypot(K[0] - P[0], K[1] - P[1]), q = tx || ty || kx || ky ? lui / l : 0; return boGoc([[4.6667, 20.6667], K, [P[0] + (K[0] - P[0]) * q, P[1] + (K[1] - P[1]) * q]], [2.2], 2.6667); };
/** moc: nx, ny (ngọn), kx, ky (khuỷu), nhanh (nhánh rời chạy vào thân, tính trên mỗi trục, âm là lùi ra; 2,33 là đầu nhánh nằm đúng khuỷu, từ đó nhánh đi theo khuỷu). */
export const ghepCanh = (dur, moc) => {
  const [a, b, c, d] = ["nx", "ny", "kx", "ky"].map((k) => doc("tx", moc[k], dur)), v = doc("tx", moc.nhanh, dur), P = dangNe(dur, "t", (t) => [a(t), b(t), c(t), d(t)], [0.1, 0.1, 0.1, 0.1]);
  const dau = khung(dur, "12 2.3333", undefined, (t) => ({ tx: a(t), ty: b(t), r: (Math.atan2(a(t) - c(t), 11 + d(t) - b(t)) * 180) / Math.PI })), dinh = (t) => { const g = Math.max(0, Math.min(1, (v(t) - 1) / 1.3333)); return g * g * (3 - 2 * g); }, nhanh = khung(dur, "14.3333 15.6667", undefined, (t) => ({ tx: -v(t) + dinh(t) * c(t), ty: -v(t) + dinh(t) * d(t) }));
  const cay = lopDang(P, than(moc.lui ?? 0.4), "net") + net("dau", "M16.3333 6.6667 12 2.3333 7.6667 6.6667"), cn = (m) => net("nhanh", "M14.3333 15.6667 19.3333 20.6667", m);
  return { spec: spec(dur, { ...P.bp, ...nhe({ dau, nhanh }) }, { tron: true }), ve: { outline: cn(2) + cay, "outline-duo": cn(1) + cay, fill: cn(2) + cay, "fill-duo": mo(0.4, cn(2)) + cay } };
};
export default {
  y: "Ghép cành: nhánh rời lùi ra xa, thân cây khuỵu xuống chờ, nhánh lao tới cắm phập vào khuỷu thân, thân bị húc oằn sang trái, cả cây dạt theo, rồi hai nhánh liền thành một, ngọn vươn vọt lên cao, nhánh rời ra thì ngọn hạ về",
  ...ghepCanh(920, {
    nhanh: "175S -1.5, 205L -1.5, 292F 1.2, 330O 2.3333, 510L 2.3333, 720G -.3, 860G 0",
    nx: "292L 0, 375O -1.5, 500S .5, 640S 0", ny: "175S 2.7, 300L 2.7, 425O -1.05, 510L -1.05, 730G .3, 870G 0",
    kx: "290L 0, 355O -2, 485S .6, 630S 0", ky: "175S .9, 290L .9, 350O 0, 440S -.4, 510L -.4, 720G 0",
  }),
};
