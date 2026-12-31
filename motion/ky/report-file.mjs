import { spec, net, mang, khoet, track, AN } from "./_dung.mjs";
import { khung, netDen, tai } from "./file.mjs";
const GIAY = "M17.6667 2.3333H6.3333C4.8606 2.3333 3.6667 3.5272 3.6667 5V19C3.6667 20.4728 4.8606 21.6667 6.3333 21.6667H17.6667C19.1395 21.6667 20.3333 20.4728 20.3333 19V5C20.3333 3.5272 19.1395 2.3333 17.6667 2.3333Z";
const DAC = "M17.6667 1.3333H6.3333c-2.0221 0-3.6667 1.6445-3.6667 3.6667v14c0 2.0221 1.6445 3.6667 3.6667 3.6667h11.3333c2.0221 0 3.6667-1.6445 3.6667-3.6667V5c0-2.0221-1.6445-3.6667-3.6667-3.6667Z";
const A = "M15.398 13.6667 12.4233 6.3333H11.5767L8.602 13.6667M9.4133 11.6667H14.5867", X = 7.6667, L = 8.6667, Y = 17.6667, N = 8;
/** Gạch chân: quet là bảng d (0 đủ dài), rồi từ a đến b đổi sang tám đốt để võng: dau là hai đầu lún, giua là lòng võng. Đốt nào cũng quay và dài ngắn dọc thân nên nét giữ độ dày. */
export const gach = (dur, quet, [a, b], dau, giua) => {
  const D = track("x", dau, dur), G = track("x", giua, dur), y = (t, i) => tai(D, t) + (tai(G, t) * 4 * i * (N - i)) / (N * N), w = L / N;
  return {
    g: { o: `${X} ${Y}`, up: "giay", d: quet, op: `0L 1, ${a}L 1, ${a + 1}L 0, ${b}L 0, ${b + 1}L 1` },
    ...Object.fromEntries(Array.from({ length: N }, (_, i) => [`v${i}`, { ...khung(dur, `${X + i * w} ${Y}`, "giay", (t) => { const h = y(t, i), k = y(t, i + 1) - h; return { ty: h, r: (Math.atan2(k, w) * 180) / Math.PI, sx: Math.hypot(w, k) / w }; }), op: `0L 0, ${a}L 0, ${a + 1}L 1, ${b}L 1, ${b + 1}L 0` }])),
  };
};
const ky = (f) => f("a", A, "") + f("g", `M${X} ${Y}h${L}`, "") + Array.from({ length: N }, (_, i) => f(`v${i}`, `M${+(X + (i * L) / N).toFixed(4)} ${Y}h${+(L / N).toFixed(4)}`, AN)).join("");
export default {
  y: "Chữ A nhún xuống rồi nhảy nghiêng lên, gạch chân quét ra đỡ bên dưới, chữ A đáp xuống làm gạch chân võng, tờ giấy lún theo rồi yên",
  spec: spec(900, {
    giay: { o: "12 22", ty: "145O .55, 345O -.9, 415L -.9, 545F .4, 600O .9, 750G -.2, 870G 0" },
    a: { o: "12 14.6667", up: "giay", ty: "145G .75, 345O -.9, 415L -.85, 545F .4, 600O 1.35, 625L 1.35, 760G -.35, 870G 0", sy: "145G .82, 290O 1.01, 415G 1, 545L 1.04, 605O .84, 760G 1.03, 870G 1", sx: "145G 1.09, 290O .97, 415G 1, 545L .97, 605O 1.09, 760G .99, 870G 1", r: "145O 2, 345O -10, 415L -10, 545F 0" },
    ...gach(900, "0L 0, 150L 0, 265S .45, 285L .45, 480S 0", [530, 872], "530L 0, 545L 0, 605O .35, 625L .35, 760G -.1, 870G 0", "530L 0, 545L 0, 605O .8, 625L .8, 760G -.4, 870G 0"),
  }, { tron: true }),
  ve: {
    outline: net("giay", GIAY) + ky((n, d, a) => net(n, d, 2, a)),
    "outline-duo": mang("giay", GIAY, 2, 'opacity=".3"') + net("giay", GIAY) + ky((n, d, a) => net(n, d, 1, a)),
    fill: khoet(ky((n, d, a) => netDen(n, d, 2, a)), mang("giay", DAC)),
    "fill-duo": mang("giay", DAC, 2, 'opacity=".4"') + ky((n, d, a) => net(n, d, 1, a)),
  },
};
