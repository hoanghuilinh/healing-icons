import { spec, doc } from "./_td.mjs";
import { quay } from "../ky/play-rotate-clockwise.mjs";
import { gonMoc, nutCua } from "../ky/arrow-trend-down.mjs";
import { haiKhuc } from "../ky/refresh-3.mjs";
import goc, { HINH } from "../ky/refresh-clockwise.mjs";
const DUR = 1150, R = quay(DUR, [[0, 100, 0, -12, 50, 50], [116.667, 800, -12, 366, 100, 100], [816.667, 966.667, 366, 360, 60, 60]]), r = doc("tx", R, DUR);
/** Khúc bị dồn ngắn văng ra ngoài vòng theo hướng của chính nó (giữa khúc nằm ở góc g lúc nghỉ, xoay theo vòng). */
const vang = (g, xa) => { const x = doc("tx", xa, DUR), f = (cs) => gonMoc((t) => x(t) * cs(((g + r(t)) * Math.PI) / 180), DUR, 0.02, nutCua(xa), 0, 3); return { tx: f(Math.cos), ty: f(Math.sin) }; };
export default {
  y: "Hai con rắn giành vòng: con trên phóng dài gần kín vòng, ép con dưới co ngắn bật văng ra ngoài, con dưới lách trở vào rồi phóng dài trả lại, ép con trên văng ra phía kia, vòng vẫn trườn xuôi kim đồng hồ rồi hai con chia đều",
  spec: spec(DUR, haiKhuc(DUR, HINH, {
    vong: { r: R, s: "100S .96, 883.333L .96, 1050S 1" }, gian: "100S -7, 116.667L -7, 350S 52, 625S -52, 816.667S 3, 966.667S 0",
    nen: { s2: "100S .95, 250S .92, 783.333L .92, 966.667S 1" },
    b: vang(79.7, "200L 0, 350O 2.3, 383.333L 2.3, 500S 0"), a: vang(259.7, "466.667L 0, 616.667O 2.3, 650L 2.3, 783.333S 0"),
  }), { tron: true }),
  ve: goc.ve,
};
