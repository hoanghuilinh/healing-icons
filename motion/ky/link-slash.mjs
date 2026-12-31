import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { VACH, chemXich, dai, an } from "./link-2-slash.mjs";
// Hai mắt xích của link.mjs móc nhau trên đường chéo, vạch cắt đúng hai cái móc. Đứt móc rồi thì mỗi mắt quật ngược quanh đầu xa của nó,
// hai móc cụt bật ra hai phía ngược nhau như chốt cài bung (link-2 hất và rơi, link-4 trượt ngang, link-5 giật thẳng). Hai mắt đối xứng qua tâm 9 9.
const DUR = 860, V = chemXich(DUR, 0.72, 245, 365), OA = "7.7333 7.7333", OB = "16.2667 16.2667";
const A = "M5.415 12.0939L4.3985 11.0773C2.5572 9.236 2.5572 6.252 4.3985 4.4107L4.4118 4.3973C6.2532 2.556 9.2372 2.556 11.0785 4.3973L13.9785 7.2973C14.4641 7.7828 14.8216 8.3477 15.0511 8.9503", A2 = "C15.6919 10.6335 15.3343 12.6084 13.9787 13.964 C13.6261 14.3177 13.2473 14.5948 12.8439 14.8088";
const B = "M18.5875 11.9061L19.604 12.9227C21.4453 14.764 21.4453 17.748 19.604 19.5893L19.5907 19.6027C17.7493 21.444 14.7653 21.444 12.924 19.6027L10.024 16.7027C9.5384 16.2172 9.181 15.6523 8.9515 15.0497", B2 = "C8.3081 13.3665 8.6657 11.3916 10.0213 10.036 C10.3765 9.6823 10.7553 9.4052 11.1588 9.1912";
const NEN = "M19.5856 12.8915L16.7064 10.0123C14.8648 8.1707 11.8791 8.1707 10.0376 10.0123C8.1961 11.8538 8.1961 14.8395 10.0376 16.6811L12.9168 19.5603C14.7584 21.4019 17.7441 21.4019 19.5856 19.5603C21.4272 17.7188 21.4272 14.7331 19.5856 12.8915Z";
const xich = (c) => net("yenb", B, c) + net("mocb", B + B2, c, AN) + net("yena", A, c) + net("moca", A + A2, c, AN);
const quat = (o, k, t) => { const d = (v) => (k * v).toFixed(2), tr = (v, w) => `40G 0, 190G ${d(0.1)}, ${t}L ${d(0.1)}, ${t + 130}O ${d(v)}, ${t + 160}L ${d(v)}, ${t + 330}G ${d(w)}, ${t + 460}G 0`; return { o, r: `40G 0, 190G .5, ${t}L .5, ${t + 130}O -20, ${t + 160}L -20, ${t + 330}G 2.5, ${t + 460}G 0`, tx: tr(-0.75, 0.1), ty: tr(-0.75, 0.1) }; };
const TA = V.xuong(11.3) + 6, TB = V.xuong(6.7) + 6, a = quat(OA, 1.3333, TA), b = quat(OB, -1.3333, TB);
export default {
  y: "Vạch rút về góc cho hai mắt xích móc chặt vào nhau, rồi chém đứt cả hai móc, mỗi mắt quật ngược quanh đầu xa như chốt cài bung ra, rồi xoay về nằm yên",
  spec: spec(DUR, {
    vach: V.vach, a, b, yena: { ...a, op: V.op.yen }, yenb: { ...b, op: V.op.yen },
    moca: V.noi(OA, "a", an(A, A2), 11.3, { thu: 35 }), mocb: V.noi(OB, "b", an(B, B2), 6.7, { thu: 45 }), khe: V.khe(OB, "b"),
    // Mép nền khép theo đường nối hai đầu móc lúc mắt dưới bật ra, để không lòi một góc nhọn.
    vat: { o: "8.6667 15.3333", up: "b", r: `${TB}L 0, ${TB + 100}O 27, ${TB + 165}L 27, ${TB + 300}G 0`, op: `${TB}L 0, ${TB + 1}L 1, ${TB + 299}L 1, ${TB + 300}L 0` },
  }, { tron: true }),
  ve: {
    outline: xich(1) + net("vach", VACH, 2),
    "outline-duo": mo(0.3, khoet(dai("khe", -9.3333, 0) + den("vat", "M8.6667 15.3333L35.3333 -11.3333H-26.6667V15.3333z", AN), mang("b", NEN, 2))) + xich(1) + net("vach", VACH),
    fill: xich(1) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, xich(2)) + net("vach", VACH),
  },
};
