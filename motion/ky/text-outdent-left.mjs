import { spec, net, mo } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dayNoi, veDay } from "./connected-dots.mjs";
import { nhe } from "./download-2.mjs";
// ===== Dùng chung cho text-outdent-left, -right: mũi không thân và hai dòng chữ giữa =====
// h: -1 mũi chỉ trái, 1 chỉ phải. Mọi quãng dọc ngang dương là theo hướng mũi. Hai dòng `g` (trên), `e` (dưới) là bộ phận động, hai dòng dài là lề giấy đứng yên.
const P = (h, x) => +(12 + h * x).toFixed(4), RAD = Math.PI / 180, YG = 9.6667, YE = 14.3333, CHOP = 8.3333, MEP = 0.3333, LE = -8.3333;
/** Đầu cánh trên (i 0), dưới (i 1) của mũi; m: { tx, cup, r } (độ; cup dương là khép, r xoay quanh tâm mũi, dương là cánh trên bị đẩy tới trước). */
const TAM = CHOP - 1.5;
const canhMui = (i, { tx, cup, r }) => { const a = (45 - cup) * RAD, k = i ? 1 : -1, x = 1.5 - 4.2426 * Math.cos(a), y = k * 4.2426 * Math.sin(a), g = r * RAD; return [TAM + tx + x * Math.cos(g) - y * Math.sin(g), 12 + x * Math.sin(g) + y * Math.cos(g)]; };
/** mui: { tx, cup, r }; mỗi dòng { goc, ngon: mốc đầu sát lề, đầu phía mũi; bam: [từ, tới] khoảng thời gian đầu dòng dính theo cánh }. Đầu dòng không bao giờ lại gần cánh hơn `khe`. */
export const thutLe = (dur, h, mui, dong, khe = 0.54) => {
  const f = (m) => (m ? doc("tx", m, dur) : () => 0), M = { tx: f(mui.tx), cup: f(mui.cup), r: f(mui.r) }, luc = (t) => ({ tx: M.tx(t), cup: M.cup(t), r: M.r(t) }), op = yenDong(dur);
  const day = (i, { goc, ngon, bam: [t0, t1] = [1e9, 0] }) => {
    const y = i ? YE : YG, A = f(goc), B = f(ngon), A0 = [P(h, LE), y], B0 = [P(h, MEP), y];
    // Lúc mới ngậm còn cách cánh một chút thì đầu dòng được hút dần vào trong 110 ms.
    const dinh = (t) => { const [x, z] = canhMui(i, luc(t)); return x - Math.sqrt(Math.max(0, (2 + khe) ** 2 - (z - y) ** 2)); }, hut = t0 < dur ? Math.max(0, dinh(t0) - MEP) : 0;
    const ngonX = (t) => { const [x, z] = canhMui(i, luc(t)), n = 2 + khe, d = Math.abs(z - y), het = d < n ? x - Math.sqrt(n * n - d * d) : 99, v = MEP + B(t); return t <= 2 || t >= dur - 3 ? MEP : t >= t0 && t <= t1 ? het - hut * Math.max(0, 1 - (t - t0) / 110) : Math.min(v, het); };
    return dayNoi(dur, A0, B0, (t) => [P(h, LE + A(t)), y], (t) => [P(h, ngonX(t)), y]);
  };
  const o = `${P(h, CHOP)} 12`, canh = (i) => khung(dur, o, "mui", (t) => ({ r: (i ? h : -h) * M.cup(t) }));
  return spec(dur, nhe({
    yen: { o: "12 12", op: op.yen }, g: day(0, dong[0]), e: day(1, dong[1]),
    mui: khung(dur, `${P(h, TAM)} 12`, undefined, (t) => ({ tx: h * M.tx(t), ...(mui.r ? { r: h * M.r(t) } : {}) })), ma: canh(0), mb: canh(1),
  }), { tron: true });
};
export const veLe = (h) => {
  const v = (c) => [[5], [19]].map(([y]) => net("le", `M${P(h, LE)} ${y}H${P(h, CHOP)}`, c)).join("") + [["g", YG], ["e", YE]].map(([n, y]) => net("yen", `M${P(h, LE)} ${y}H${P(h, MEP)}`, c) + veDay(n, [P(h, LE), y], [P(h, MEP), y], c)).join("");
  const m = (c) => [["ma", 9], ["mb", 15]].map(([n, y]) => net(n, `M${P(h, CHOP)} 12L${P(h, CHOP - 3)} ${y}`, c)).join(""), n = v(1) + m(2);
  return { outline: n, "outline-duo": v(1) + m(1), fill: n, "fill-duo": mo(0.4, v(2)) + m(1) };
};
export default {
  y: "Kéo dây thun: mũi với vào trong, khép cánh ngậm lấy đầu hai dòng giữa rồi lôi ngược ra lề trái, hai dòng bị kéo căng dài ra, đuôi dòng cũng trượt theo một chút, rồi tuột khỏi cánh, hai dòng bật thun về co ngắn quá đà, mũi lảo đảo về chỗ",
  spec: thutLe(900, -1, { tx: "160S -1.3, 190L -1.3, 350S 2, 400O 2.45, 465L 2.45, 625S -.5, 760S 0", cup: "40L 0, 160S 25, 455L 23, 540S -12, 555L -12, 660S 5, 780S 0" }, [
    { bam: [165, 430], ngon: "165L 0, 430L 4.09, 540S -2.2, 690S .5, 820S 0", goc: "230L 0, 400S .8, 430L .8, 540S -.5, 690S 0" },
    { bam: [165, 455], ngon: "165L 0, 455L 4.09, 575S -2.2, 720S .5, 840S 0", goc: "230L 0, 400S .8, 455L .8, 575S -.5, 720S 0" },
  ]),
  ve: veLe(-1),
};
