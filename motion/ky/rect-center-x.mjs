import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Ô say rượu trong hành lang hẹp: hai vách đứng trên chân, chỉ ngả khi vai ô đè tới =====
const Y1 = 3.6667, Y2 = 20.3333, O = "M15 7.6667H9C8.2636 7.6667 7.6667 8.2636 7.6667 9V15C7.6667 15.7364 8.2636 16.3333 9 16.3333H15C15.7364 16.3333 16.3333 15.7364 16.3333 15V9C16.3333 8.2636 15.7364 7.6667 15 7.6667Z";
const OT = "M15 6.6667H9C7.7113 6.6667 6.6667 7.7113 6.6667 9V15C6.6667 16.2887 7.7113 17.3333 9 17.3333H15C16.2887 17.3333 17.3333 16.2887 17.3333 15V9C17.3333 7.7113 16.2887 6.6667 15 6.6667Z", RAD = Math.PI / 180, DAY = 17.3333;
/** Khe từ ô (dời x, y, nghiêng r quanh đáy) tới vách bên q (-1 trái, 1 phải) đang ngả a độ ra ngoài. */
export const kheVach = (x, y, r, q, a) => {
  const c = Math.cos(r * RAD), s = Math.sin(r * RAD); let m = 99;
  for (let i = 0; i <= 40; i++) {
    const l = (i / 40) * (Y2 - Y1), px = 12 + q * 8.3333 + q * l * Math.sin(a * RAD) - 12 - x, py = Y2 - l * Math.cos(a * RAD) - DAY - y;
    const u = px * c + py * s, v = -px * s + py * c + 5.3333;
    m = Math.min(m, Math.hypot(Math.max(0, Math.abs(u) - 3), Math.max(0, Math.abs(v) - 3)) - 2.3333 - 1);
  }
  return m;
};
/** o: mốc của ô (tx, ty, r quanh đáy). lo: { w, z } độ bật của vách, khe: khe giữ lúc vai đè vào vách. */
export const sayRuou = (dur, { o, lo: { w = 0.022, z = 0.4 } = {}, khe = 0.55 }) => {
  const [X, Y, R] = ["tx", "ty", "r"].map((k) => (o[k] ? doc(k, o[k], dur) : () => 0));
  const vach = (q) => {
    let a = 0, v = 0; const G = [0];
    for (let t = 1; t <= dur; t++) {
      v += -w * w * a - 2 * z * w * v; a += v;
      const K = (d) => kheVach(X(t), Y(t), R(t), q, d);
      if (K(a) < khe) { let p = a, h = a + 20; for (let i = 0; i < 18; i++) { const m = (p + h) / 2; if (K(m) < khe) p = m; else h = m; } v = Math.min(0.12, Math.max(v, h - a)); a = h; }
      G.push(a * q * Math.min(1, (dur - t) / (dur * 0.1)));
    }
    const n = Math.round(dur / 12), b = G.findIndex((g) => Math.abs(g) > 0.02); // trước lúc bị đè vách đứng yên tuyệt đối
    return `${b - 1}L 0, ` + Array.from({ length: n + 1 }, (_, i) => Math.round((i * dur) / n)).filter((t) => t > b + 4).map((t) => `${t}L ${+G[t].toFixed(2)}`).join(", ");
  };
  const v = (q, c) => net(q < 0 ? "trai" : "phai", `M${q < 0 ? 3.6667 : 20.3333} ${Y2}V${Y1}`, c), hai = (c) => v(-1, c) + v(1, c);
  return {
    spec: spec(dur, { o: { o: `12 ${DAY}`, ...o }, trai: { o: `3.6667 ${Y2}`, r: vach(-1) }, phai: { o: `20.3333 ${Y2}`, r: vach(1) } }, { tron: true }),
    ve: { outline: hai(1) + net("o", O, 2), "outline-duo": mang("o", O, 2, 'opacity=".3"') + hai(1) + net("o", O), fill: hai(2) + mang("o", OT), "fill-duo": mo(0.4, hai(2)) + mang("o", OT) },
  };
};
export default {
  y: "Say rượu trong hành lang: ô loạng choạng ngả người sang trái, vai đè vách trái ngả ra, vách bật trả hất ô nhào sang phải đè vách phải, rồi bị đẩy dựng dậy, lắc lư một cái và đứng thẳng đúng giữa hai vách",
  ...sayRuou(900, { o: { tx: "110S .5, 270S -1.5, 300L -1.5, 470S 1.5, 500L 1.5, 650S -.3, 790S 0", r: "110S 3, 270S -11, 300L -11, 470S 10.5, 500L 10.5, 650S -2.5, 790S 0" } }),
};
