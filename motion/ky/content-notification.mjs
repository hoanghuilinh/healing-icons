import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { yenDong } from "./chats.mjs";
import { tron } from "./connected-dots-2.mjs";
const TAM = [19.3333, 4.6667];
/** Chấm báo tròn dùng chung (bộ phận "bao"). c: tâm; bốn style cùng cỡ như hình gốc: nét bán kính 3, Fill 3,3333, Fill Duo 3; ho(w): khoảng hở rộng w quanh chấm Fill Duo, để trong mặt nạ. */
export const chamBao = (c) => ({
  outline: net("bao", tron(c, 3), 2),
  "outline-duo": mang("bao", tron(c, 3), 2, 'opacity=".3"') + net("bao", tron(c, 3)),
  fill: mang("bao", tron(c, 3.3333), 2),
  "fill-duo": mang("bao", tron(c, 3)),
  ho: (w = 2) => den("bao", tron(c, 3 + w)),
});
/** Chuyển động của chấm báo: nhip: các mốc [lúc, đường cong, cỡ, đi vào]; đi vào là quãng chéo xuống trái (âm là ra góc trên phải). */
export const nhayBao = (nhip, c = TAM) => { const m = (f) => nhip.map((n) => `${n[0]}${n[1]} ${f(n).toFixed(4)}`).join(", "); return { o: c.join(" "), s: m((n) => n[2]), tx: m((n) => -n[3]), ty: m((n) => n[3]) }; };
const TO = "M19.6667 11.658V18.3333C19.6667 19.8067 18.4733 21 17 21H5.6667C4.1933 21 3 19.8067 3 18.3333V7C3 5.5267 4.1933 4.3333 5.6667 4.3333H12.342";
// Fill Duo: tờ giấy đủ góc, chỗ khuyết là khoảng hở của chấm báo (mặt nạ), nên khuyết luôn tròn đều quanh chấm.
const TOD = "M17 3.3333H5.6667A3.6667 3.6667 0 0 0 2 7V18.3333A3.6667 3.6667 0 0 0 5.6667 22H17A3.6667 3.6667 0 0 0 20.6667 18.3333V7A3.6667 3.6667 0 0 0 17 3.3333Z";
// Hai dòng chữ: lúc động là nét dài hơn hình gốc 2 đơn vị, vẽ bao nhiêu dài bấy nhiêu, thêm khúc không vẽ tới để nới khung bao.
const X = 7.3333, DU = "v1.5v-3", DONG = [["c1", 10.3333, 4.3333], ["c2", 15, 8]];
const chu = (c) => DONG.map(([n, y, l]) => net("cy", `M${X} ${y}H${+(X + l).toFixed(4)}`, c) + net(n, `M${X} ${y}h${l + 2}${DU}`, c, AN)).join("");
/** Hai dòng chữ trên tờ; moc: hai bảng mốc [lúc, đường cong, độ dài so với dòng gốc]. */
export const chuRa = (dur, moc) => ({
  cy: { o: "7 12", up: "to", op: yenDong(dur).yen },
  ...Object.fromEntries(DONG.map(([n, y, l], i) => [n, { o: `${X} ${y}`, up: "to", d: [[0, "L", l], ...moc[i], [dur, "L", l]].map(([t, e, v]) => `${t}${e} ${((1 - v / (l + 6.5)) / 1.01).toFixed(5)}`).join(", "), op: yenDong(dur).dong }])),
});
const DUR = 900, ch = chamBao(TAM);
export default {
  y: "Chấm báo co lại rồi bật to hai nhịp, nhịp sau mạnh hơn, mỗi nhịp làm tờ giấy giật lùi về góc dưới trái và một dòng chữ chạy ra",
  spec: spec(DUR, {
    bao: nhayBao([[125, "O", 0.82, 0], [145, "L", 0.82, 0], [235, "F", 1.12, 0.35], [345, "G", 0.88, 0.1], [445, "F", 1.2, 0.5], [505, "L", 1.2, 0.5], [680, "G", 0.96, 0], [800, "G", 1, 0]]),
    to: { o: "3 21", tx: "220L 0, 312O -.8, 427G -.1, 528O -1.5, 560L -1.5, 720G .2, 840G 0", ty: "220L 0, 312O .8, 427G .1, 528O 1.3, 560L 1.3, 720G -.2, 840G 0", r: "220L 0, 312O 1, 427G 0, 528O 2, 560L 2, 720G -.4, 840G 0" },
    ...chuRa(DUR, [[[30, "L", 4.3333], [160, "S", 0.5], [225, "L", 0.5], [385, "O", 5.3], [430, "L", 5.3], [600, "G", 4.3333]], [[60, "L", 8], [200, "S", 0.5], [430, "L", 0.5], [585, "O", 9], [630, "L", 9], [790, "G", 8]]]),
  }, { tron: true }),
  ve: {
    outline: net("to", TO) + chu(2) + ch.outline,
    "outline-duo": net("to", TO) + chu(1) + ch["outline-duo"],
    fill: net("to", TO) + chu(2) + ch.fill,
    "fill-duo": khoet(ch.ho(), mang("to", TOD, 2, 'opacity=".4"')) + chu(1) + ch["fill-duo"],
  },
};
