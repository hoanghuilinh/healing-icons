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
const X1 = 6.3333, X2 = 10.3333, NUA = 4.3333, MEP = 5.14, KHE = 2.82, s = (n) => +n.toFixed(2);
/** mui, duoi, cup: mũi tên; tam: mép phải tấm tự dời (khi không bị mũi ép); rong: bề ngang tự nhiên thêm bớt; ca: cả hộp; sau: bản tô không có ruột nên mũi đi sâu thêm chừng này, ép tấm mỏng hơn (bộ phận riêng, tên thêm "f"). */
export const uiTam = (dur, { mui, duoi, cup, tam, rong, ca, sau = 1 }) => {
  const Q = doc("tx", tam, dur), R = doc("tx", rong, dur), W = (t) => X2 - X1 + R(t);
  const them = (moc, k) => { const f = doc("tx", moc, dur), m = Math.max(...Array.from({ length: 101 }, (_, i) => f((i * dur) / 100))); return (t) => f(t) * (f(t) > 0 ? 1 + k / m : 1); };
  const bo = (k, f) => {
    const M = them(mui, k), phai = (t) => Math.min(X2 + Q(t), T.chop[0] - M(t) - KHE), dang = (t) => phai(t) - Math.max(MEP, phai(t) - W(t));
    const { chop, ...ten } = tenKeo(dur, T, { mui: ghi(M, dur), duoi: ghi(them(duoi, k), dur), ...(cup ? { cup } : {}) }), P = dangNe(dur, f + "p", (t) => [dang(t) - 4], [0.16], { o: "8 12", up: f + "ngan" });
    return { P, bp: { ...P.bp, ...nhe({ [f + "ngan"]: { o: "8 12", tx: ghi((t) => phai(t) - X2, dur) }, ...Object.fromEntries(Object.entries(ten).map(([n, b]) => [f + n, b])) }) } };
  };
  const A = bo(0, ""), B = bo(sau, "f"), ten = (c, ve) => noi({ x: veTen(T, c, ve) }, T).x.replace(/data-part="/g, '$&f');
  // Hình gốc của Fill Duo có tấm cao hơn, lệch trái 0,6667 và chóp mũi lệch trái 0,3333.
  const ve = (dx, n) => ([w]) => { const x = s(X2 - dx - 4 - w), h = s(n - w * (w < 0 ? 0.55 : 0.6)); return `M${x} ${s(12 - h)}H${s(X2 - dx)}V${s(12 + h)}H${x}Z`; }, d = ve(0, NUA);
  const dai = noi({
    outline: net("hop", VO) + lopDang(A.P, d, "net", 2) + veTen(T, 2), "outline-duo": mo(0.3, khoet(lopDang(A.P, d, "mang", "#000"), mang("hop", VO, 2))) + net("hop", VO) + lopDang(A.P, d, "net") + veTen(T),
    fill: net("hop", VO) + lopDang(B.P, d, "dac", 2) + ten(2), "fill-duo": mo(0.4, mang("hop", KHOI, 2)) + lopDang(B.P, ve(0.6667, 5), "dac") + ten(1, (p, q, x) => net(p, p.startsWith("canh") ? q.replace(/M13.3333 12L16/, "M13 12L15.6667") : q, 1, x)),
  }, T);
  return { spec: spec(dur, { ...(ca ? { root: { o: "12 12", ...ca } } : {}), ...A.bp, ...B.bp }, { tron: true }), ve: dai };
};
export default {
  y: "Ủi tấm: mũi tên lùi nhẹ rồi ủi chậm đều một mạch, dồn tấm sát vào mép trái, tấm hẹp dần theo mũi tới khi bẹp dí, bị ép nên cao vống lên, chịu một nhịp, rồi tấm phình to trở ra hất mũi tên bật lại, xẹp về vừa chỗ",
  ...gon(uiTam(920, {
    mui: "130S -.9, 165L -.9, 440G 2.5, 510L 2.5, 615G -1, 770S .15, 860S 0", duoi: "130S -.75, 170L -.75, 450G 2.1, 510L 2.1, 635G -.8, 775S .15, 860S 0", cup: "165L 0, 300S 4, 440S -6, 510L -6, 615S 0",
    tam: "510L 0, 615S .55, 775S -.1, 860S 0", rong: "555L 0, 635S .7, 785S 0",
    ca: { tx: "330L 0, 450S -1.05, 510L -1.05, 650S .3, 800S 0" },
  })),
};
