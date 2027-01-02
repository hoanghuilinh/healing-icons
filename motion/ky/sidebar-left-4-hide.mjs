import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { netDen } from "./file.mjs";
import { noi } from "./follow-obj-up.mjs";
import { lopDang } from "./import.mjs";
import { VO, KHOI, gon } from "./layout-move-to-bottom.mjs";
import { dangNe } from "./merge.mjs";
// Tấm là túi hơi mềm: mép phải không bao giờ lại gần chóp mũi hơn KHE, mép trái không lố MEP (sát vách). Bề ngang còn bao nhiêu thì bề cao nở bù bấy nhiêu, mọi dáng vẽ bằng toạ độ nên nét luôn dày 2.
const T = { chop: [13.3333, 12], canh: [[16, 9.3333], [16, 14.6667]], duoi: [18.3333, 12] };
const X1 = 6.3333, X2 = 10.3333, NUA = 4.3333, MEP = 5.05, KHE = 2.82, s = (n) => +n.toFixed(2);
/** mui, duoi, cup: mũi tên; tam: mép phải tấm tự dời (khi không bị mũi ép); rong: bề ngang tự nhiên thêm bớt; ca: cả hộp. */
export const uiTam = (dur, { mui, duoi, cup, tam, rong, ca }) => {
  const M = doc("tx", mui, dur), Q = doc("tx", tam, dur), R = doc("tx", rong, dur), W = (t) => X2 - X1 + R(t);
  const phai = (t) => Math.min(X2 + Q(t), T.chop[0] - M(t) - KHE), trai = (t) => Math.max(MEP, phai(t) - W(t)), dang = (t) => phai(t) - trai(t);
  const A = { ngan: { o: "8 12", tx: ghi((t) => phai(t) - X2, dur) } }, P = dangNe(dur, "p", (t) => [dang(t) - 4], [0.16], { o: "8 12", up: "ngan" });
  // Hình gốc của Fill Duo có tấm cao hơn, lệch trái 0,6667 và chóp mũi lệch trái 0,3333.
  const ve = (dx, n) => ([w]) => { const x = s(X2 - dx - 4 - w), h = s(n - w * (w < 0 ? 0.85 : 0.6)); return `M${x} ${s(12 - h)}H${s(X2 - dx)}V${s(12 + h)}H${x}Z`; }, d = ve(0, NUA);
  return {
    do: { phai, trai, M },
    spec: spec(dur, { ...(ca ? { root: { o: "12 12", ...ca } } : {}), ...P.bp, ...nhe({ ...A, ...tenKeo(dur, T, { mui, duoi, ...(cup ? { cup } : {}) }) }) }, { tron: true }),
    ve: noi({
      outline: net("hop", VO) + lopDang(P, d, "net", 2) + veTen(T, 2), "outline-duo": mo(0.3, khoet(lopDang(P, d, "mang", "#000"), mang("hop", VO, 2))) + net("hop", VO) + lopDang(P, d, "net") + veTen(T),
      fill: net("hop", VO) + lopDang(P, d, "dac", 2) + veTen(T, 2), "fill-duo": mo(0.4, mang("hop", KHOI, 2)) + lopDang(P, ve(0.6667, 5), "dac") + veTen(T, 1, (p, q, x) => net(p, p.startsWith("canh") ? q.replace(/M13.3333 12L16/, "M13 12L15.6667") : q, 1, x)),
    }, T),
  };
};
export default {
  y: "Ủi tấm: mũi tên lùi lấy đà rồi ủi một mạch vào tấm, dồn tấm vào sát mép trái và ép nó bẹp dí, tấm phồng cao lên như đệm hơi, chịu một nhịp, rồi tấm phình to trở ra hất mũi tên bật lại, xẹp về vừa chỗ",
  ...gon(uiTam(920, {
    mui: "145S -1.2, 175L -1.2, 300F 1.3, 390O 2.55, 490L 2.55, 600G -1.1, 760S .15, 860S 0", duoi: "145S -1, 180L -1, 310F 1.2, 400O 2.1, 490L 2.1, 625G -.9, 770S .15, 860S 0", cup: "175L 0, 290S 5, 390O -6, 490L -6, 600S 0",
    tam: "490L 0, 600S .55, 770S -.1, 860S 0", rong: "540L 0, 620S .7, 780S 0",
    ca: { tx: "262L 0, 400O -1.05, 490L -1.05, 640S .3, 800S 0" },
  })),
};
