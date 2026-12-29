import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { VACH, chemXich, dai, an } from "./link-2-slash.mjs";
// Hai mắt xích của link.mjs móc nhau trên đường chéo, vạch cắt đúng hai cái móc. Đứt móc rồi thì mỗi mắt quật ngược quanh đầu xa của nó,
// hai móc cụt bật ra hai phía ngược nhau như chốt cài bung (link-2 hất và rơi, link-4 trượt ngang, link-5 giật thẳng). Hai mắt đối xứng qua tâm 9 9.
const DUR = 860, V = chemXich(DUR, 0.72, 245, 365), OA = "5.8 5.8", OB = "12.2 12.2";
const A = "M4.06128 9.07039L3.29887 8.30799C1.91787 6.92699 1.91787 4.68899 3.29887 3.30799L3.30887 3.29799C4.68987 1.91699 6.92787 1.91699 8.30887 3.29799L10.4839 5.47299C10.8481 5.83709 11.1162 6.26079 11.2883 6.71269", A2 = "C11.7689 7.9751 11.5007 9.4563 10.484 10.473 C10.2196 10.7383 9.93549 10.9461 9.63289 11.1066";
const B = "M13.9406 8.9296L14.703 9.69199C16.084 11.073 16.084 13.311 14.703 14.692L14.693 14.702C13.312 16.083 11.074 16.083 9.69302 14.702L7.51802 12.527C7.15382 12.1629 6.88572 11.7392 6.71362 11.2873", B2 = "C6.2311 10.0249 6.4993 8.5437 7.516 7.527 C7.78239 7.2617 8.06649 7.0539 8.36909 6.8934";
const NEN = "M14.6892 9.66862L12.5298 7.5092C11.1486 6.12805 8.90935 6.12805 7.5282 7.5092C6.14704 8.89036 6.14704 11.1296 7.5282 12.5108L9.68761 14.6702C11.0688 16.0514 13.3081 16.0514 14.6892 14.6702C16.0704 13.2891 16.0704 11.0498 14.6892 9.66862Z";
const xich = (c) => net("yenb", B, c) + net("mocb", B + B2, c, AN) + net("yena", A, c) + net("moca", A + A2, c, AN);
const quat = (o, k, t) => { const d = (v) => (k * v).toFixed(2), tr = (v, w) => `40G 0, 190G ${d(0.1)}, ${t}L ${d(0.1)}, ${t + 130}O ${d(v)}, ${t + 160}L ${d(v)}, ${t + 330}G ${d(w)}, ${t + 460}G 0`; return { o, r: `40G 0, 190G .5, ${t}L .5, ${t + 130}O -20, ${t + 160}L -20, ${t + 330}G 2.5, ${t + 460}G 0`, tx: tr(-0.75, 0.1), ty: tr(-0.75, 0.1) }; };
const TA = V.xuong(11.3) + 6, TB = V.xuong(6.7) + 6, a = quat(OA, 1, TA), b = quat(OB, -1, TB);
export default {
  y: "Vạch rút về góc cho hai mắt xích móc chặt vào nhau, rồi chém đứt cả hai móc, mỗi mắt quật ngược quanh đầu xa như chốt cài bung ra, rồi xoay về nằm yên",
  spec: spec(DUR, {
    vach: V.vach, a, b, yena: { ...a, op: V.op.yen }, yenb: { ...b, op: V.op.yen },
    moca: V.noi(OA, "a", an(A, A2), 11.3, { thu: 35 }), mocb: V.noi(OB, "b", an(B, B2), 6.7, { thu: 45 }), khe: V.khe(OB, "b"),
    // Mép nền khép theo đường nối hai đầu móc lúc mắt dưới bật ra, để không lòi một góc nhọn.
    vat: { o: "6.5 11.5", up: "b", r: `${TB}L 0, ${TB + 100}O 27, ${TB + 165}L 27, ${TB + 300}G 0`, op: `${TB}L 0, ${TB + 1}L 1, ${TB + 299}L 1, ${TB + 300}L 0` },
  }, { tron: true }),
  ve: {
    outline: xich(1) + net("vach", VACH, 2),
    "outline-duo": mo(0.3, khoet(dai("khe", -7, 0) + den("vat", "M6.5 11.5L26.5 -8.5H-20V11.5z", AN), mang("b", NEN, 2))) + xich(1) + net("vach", VACH),
    fill: xich(1) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, xich(2)) + net("vach", VACH),
  },
};
