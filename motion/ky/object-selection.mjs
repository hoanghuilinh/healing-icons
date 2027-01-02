import { spec, net, mang, mo } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
// ===== Ba tay nắm nối bằng hai đường co giãn, khung đứt ở góc dưới phải =====
const O = { a: [2.3333, 2.3333], b: [16.3333, 2.3333], c: [2.3333, 16.3333] }, DO = 180 / Math.PI;
const o = ([x, y]) => `M${x + 1.3333} ${y}h2.6667a1.3333 1.3333 0 0 1 1.3333 1.3333v2.6667a1.3333 1.3333 0 0 1-1.3333 1.3333h-2.6667a1.3333 1.3333 0 0 1-1.3333-1.3333v-2.6667a1.3333 1.3333 0 0 1 1.3333-1.3333Z`;
const oT = ([x, y]) => `M${x + 1.576} ${y - 0.3333}h2.1813c1.0545 0 1.9093.8548 1.9093 1.9095v2.1809c0 1.0547-.8548 1.9095-1.9093 1.9095h-2.1813c-1.0545 0-1.9093-.8548-1.9093-1.9095v-2.1809c0-1.0547.8548-1.9095 1.9093-1.9095Z`;
const GOC = { k1: "m11.6667 14.6667v-1c0-1.1045.8955-2 2-2h1", k2: "m18.6667 11.6667h1c1.1045 0 2 .8955 2 2v1", k3: "m14.6667 21.6667h-1c-1.1045 0-2-.8955-2-2v-1", k4: "m21.6667 18.6667v1c0 1.1045-.8955 2-2 2h-1" };
const GOCT = { k1: "m11 14v-1c0-1.1045.8955-2 2-2h1", k2: "m18 11h1c1.1045 0 2 .8955 2 2v1", k3: "m14 21h-1c-1.1045 0-2-.8955-2-2v-1", k4: "m21 18v1c0 1.1045-.8955 2-2 2h-1" }; // hai bản tô
/** a, b, c: mốc tx, ty của ba tay nắm (góc, phải, dưới); k1 (tx = ty) đến k4: bốn góc khung đứt (trên trái, trên phải, dưới trái, dưới phải). Hai đường tự nối theo tay nắm: dời, xoay, co theo chiều dài nên nét luôn dày 2. */
export const keoGoc = (dur, { a, b, c, ...k }) => {
  const C = 2.75, K1 = doc("tx", k.k1.tx, dur); // tay nắm húc tới đâu góc k1 bị đẩy tới đó, khe giữ khoảng 1
  const f = ({ tx, ty }) => [tx, ty].map((m, i) => doc(i ? "ty" : "tx", m ?? "1L 0", dur)), [ax, ay] = f(a), [bx, by] = f(b), [cx, cy] = f(c), L = 8.6667;
  const n = (t) => [ax(t) - bx(t) - L, ay(t) - by(t)], d = (t) => [ax(t) - cx(t), ay(t) - cy(t) - L], g = (h) => ghi(h, dur);
  // Co cả nét tính luôn hai đầu tròn (L + 2), gốc ở mép ngoài đầu tròn, để đầu nét không lồi vào ruột tay nắm.
  const rn = (t) => { const [x, y] = n(t); return Math.atan2(-y, -x); }, rd = (t) => { const [x, y] = d(t); return Math.atan2(x, -y); }, e = (r) => 1 - 0.2 * Math.abs(Math.sin(2 * r)); // đường xếch thì rụt đầu vào thêm một chút
  const day1 = g((t) => Math.max(K1(t), ax(t) - C));
  return {
    spec: spec(dur, {
      a: { o: "5 5", ...a }, b: { o: "19 5", ...b }, c: { o: "5 19", ...c },
      ngang: { o: "17.3333 5", tx: g((t) => bx(t) + Math.cos(rn(t)) * e(rn(t)) - 1), ty: g((t) => by(t) + Math.sin(rn(t)) * e(rn(t))), r: g((t) => rn(t) * DO), sx: g((t) => (Math.hypot(...n(t)) + 2 * e(rn(t))) / (L + 2)) },
      doc: { o: "5 17.3333", tx: g((t) => cx(t) - Math.sin(rd(t)) * e(rd(t))), ty: g((t) => cy(t) + Math.cos(rd(t)) * e(rd(t)) - 1), r: g((t) => rd(t) * DO), sy: g((t) => (Math.hypot(...d(t)) + 2 * e(rd(t))) / (L + 2)) },
      ...Object.fromEntries(Object.entries(k).map(([p, v]) => [p, { o: "16.6667 16.6667", ...(p === "k1" ? { tx: day1, ty: day1 } : v) }])),
    }),
    ve: (() => {
      const day = (m) => net("ngang", "M16.3333 5H7.6667", m) + net("doc", "M5 7.6667V16.3333", m), dut = (m, G = GOC) => Object.entries(G).map(([p, h]) => net(p, h, m)).join(""), ba = (h, v, m, t) => Object.entries(O).map(([p, q]) => h(p, v(q), m, t)).join("");
      return { outline: day(1) + ba(net, o) + dut(2), "outline-duo": ba(mang, o, 2, 'opacity=".3"') + day(1) + ba(net, o) + dut(1), fill: dut(2, GOCT) + day(1) + ba(mang, oT), "fill-duo": mo(0.4, day(2), ba(mang, oT, 2)) + dut(1, GOCT) };
    })(),
  };
};
const ca = (m) => ({ tx: m, ty: m });
export default {
  y: "Nắm góc mà thúc: tay nắm ở góc nhích ra lấy đà rồi lao chéo vào trong, hai đường xếch lại và ngắn đi, lôi hai tay nắm kia ngả theo, góc húc khung đứt dồn về góc dưới phải, khung đứt bật nẩy trả, góc văng về chỗ kéo hai đường căng thẳng",
  ...keoGoc(880, {
    a: ca("125S -1.05, 155L -1.05, 335G 4.1, 395L 4, 560S -1, 710S .3, 830S 0"),
    b: { tx: "170L 0, 345S -.3, 400L -.3, 575S .5, 720S -.1, 835S 0", ty: "170L 0, 345S .6, 400L .6, 575S -.6, 720S .1, 835S 0" },
    c: { ty: "170L 0, 345S -.3, 400L -.3, 575S .5, 720S -.1, 835S 0", tx: "170L 0, 345S .6, 400L .6, 575S -.6, 720S .1, 835S 0" },
    k1: ca("275L 0, 345O 1.3, 400L 1.3, 560S -.7, 715S .15, 835S 0"),
    k2: { tx: "268L 0, 355O 1.05, 410L 1.05, 570S .6, 720S -.1, 835S 0", ty: "268L 0, 355O 1.3, 410L 1.3, 570S -.7, 720S .1, 835S 0" },
    k3: { ty: "268L 0, 355O 1.05, 410L 1.05, 570S .6, 720S -.1, 835S 0", tx: "268L 0, 355O 1.3, 410L 1.3, 570S -.7, 720S .1, 835S 0" },
    k4: ca("275L 0, 365O 1.05, 420L 1.05, 580S .5, 725S -.1, 840S 0"),
  }),
};
