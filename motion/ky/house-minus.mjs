import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Nhà tách ba phần như house.mjs (mái, tường co ngắn quanh y 14, nền), nên nét không dày mỏng khi mái hạ xuống.
const MAI = "M3.6667 8.9947c0-.4173.1947-.8093.5267-1.0613l7-5.32a1.3333 1.3333 0 0 1 1.6133 0l7 5.32a1.3333 1.3333 0 0 1 .5267 1.0613", COT = "M3.6667 8.9947V18.6667M20.3333 8.9947V18.6667", NEN = "M3.6667 18.6667v.3333a2.6667 2.6667 0 0 0 2.6667 2.6667h11.3333a2.6667 2.6667 0 0 0 2.6667-2.6667V18.6667";
const KM = "M13.4133 1.8173a2.3333 2.3333 0 0 0-2.8253 0l-7 5.32A2.3333 2.3333 0 0 0 2.6667 8.9947V10.1333h1.3333v2.6667h16v-2.6667h1.3333V8.9947a2.3333 2.3333 0 0 0-.9213-1.8573z", KC = "M2.6667 9.3333h18.6667v9.6H2.6667z", KN = "M2.6667 18.1333v.8667A3.6667 3.6667 0 0 0 6.3333 22.6667h11.3333A3.6667 3.6667 0 0 0 21.3333 19v-.8667h-1.3333V16H4v2.1333z";
// Dấu trừ là một nét liền: d rút một đầu, tx dời đúng nửa phần đã rút nên luôn co và dài ra quanh tâm.
const TRU = "M15.3333 13.6667H8.6667";
// Mái hạ xuống bao nhiêu (âm là nhấc quá một chút), trễ 50 ms sau lúc dấu bung; tường co giãn theo đúng quãng đó.
const CAO = [[250, "L", 0], [415, "S", 3.3333], [485, "L", 3.3333], [680, "G", -0.4], [800, "G", 0]];
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra hai phía, ghì cả mái nhà hạ thấp xuống cho nhà lùn đi, rồi dấu dịu lại và tường đẩy mái về chỗ",
  spec: spec(840, {
    tru: { o: "12 13.6667", d: "160O .44, 200G .44, 390O 0", tx: "160O -1.4667, 200G -1.4667, 390O 0", sx: "200G 1, 390O 1.2, 480G 1.2, 650G .97, 780G 1", ty: "160O -.6667, 200G -.6667, 390O 1.6, 480G 1.6, 660G -.16, 780G 0" },
    mai: { o: "12 8.9947", ty: CAO.map(([t, e, v]) => `${t}${e} ${v}`).join() },
    cot: { o: "12 18.6667", sy: CAO.map(([t, e, v]) => `${t}${e} ${+(1 - v / 9.672).toFixed(4)}`).join() },
  }, { tron: true }),
  ve: {
    outline: net("cot", COT) + net("mai", MAI) + net("nen", NEN) + net("tru", TRU, 2),
    "outline-duo": mo(0.3, mang("mai", MAI + "V12.6667H3.6667z", 2), mang("cot", "M3.6667 8.8h16.6667v10.1333H3.6667z", 2), mang("nen", NEN + "V16H3.6667z", 2)) + net("cot", COT) + net("mai", MAI) + net("nen", NEN) + net("tru", TRU),
    fill: khoet(netDen("tru", TRU), mang("cot", KC) + mang("mai", KM) + mang("nen", KN)),
    "fill-duo": mo(0.4, mang("cot", KC, 2), mang("mai", KM, 2), mang("nen", KN, 2)) + net("tru", TRU),
  },
};
