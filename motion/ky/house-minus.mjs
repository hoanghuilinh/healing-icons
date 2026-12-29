import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Nhà tách ba phần như house.mjs (mái, tường co ngắn quanh y 14, nền), nên nét không dày mỏng khi mái hạ xuống.
const MAI = "M2.75 6.746c0-.313.146-.607.395-.796l5.25-3.99a1 1 0 0 1 1.21 0l5.25 3.99a1 1 0 0 1 .395.796", COT = "M2.75 6.746V14M15.25 6.746V14", NEN = "M2.75 14v.25a2 2 0 0 0 2 2h8.5a2 2 0 0 0 2-2V14";
const KM = "M10.06 1.363a1.75 1.75 0 0 0-2.119 0l-5.25 3.99A1.75 1.75 0 0 0 2 6.746V7.6h1v2h12v-2h1V6.746a1.75 1.75 0 0 0-.691-1.393z", KC = "M2 7h14v7.2H2z", KN = "M2 13.6v.65A2.75 2.75 0 0 0 4.75 17h8.5A2.75 2.75 0 0 0 16 14.25v-.65h-1V12H3v1.6z";
// Dấu trừ là một nét liền: d rút một đầu, tx dời đúng nửa phần đã rút nên luôn co và dài ra quanh tâm.
const TRU = "M11.5 10.25H6.5";
// Mái hạ xuống bao nhiêu (âm là nhấc quá một chút), trễ 50 ms sau lúc dấu bung; tường co giãn theo đúng quãng đó.
const CAO = [[250, "L", 0], [415, "S", 2.5], [485, "L", 2.5], [680, "G", -0.3], [800, "G", 0]];
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra hai phía, ghì cả mái nhà hạ thấp xuống cho nhà lùn đi, rồi dấu dịu lại và tường đẩy mái về chỗ",
  spec: spec(840, {
    tru: { o: "9 10.25", d: "160O .44, 200G .44, 390O 0", tx: "160O -1.1, 200G -1.1, 390O 0", sx: "200G 1, 390O 1.2, 480G 1.2, 650G .97, 780G 1", ty: "160O -.5, 200G -.5, 390O 1.2, 480G 1.2, 660G -.12, 780G 0" },
    mai: { o: "9 6.746", ty: CAO.map(([t, e, v]) => `${t}${e} ${v}`).join() },
    cot: { o: "9 14", sy: CAO.map(([t, e, v]) => `${t}${e} ${+(1 - v / 7.254).toFixed(4)}`).join() },
  }, { tron: true }),
  ve: {
    outline: net("cot", COT) + net("mai", MAI) + net("nen", NEN) + net("tru", TRU, 2),
    "outline-duo": mo(0.3, mang("mai", MAI + "V9.5H2.75z", 2), mang("cot", "M2.75 6.6h12.5v7.6H2.75z", 2), mang("nen", NEN + "V12H2.75z", 2)) + net("cot", COT) + net("mai", MAI) + net("nen", NEN) + net("tru", TRU),
    fill: khoet(netDen("tru", TRU), mang("cot", KC) + mang("mai", KM) + mang("nen", KN)),
    "fill-duo": mo(0.4, mang("cot", KC, 2), mang("mai", KM, 2), mang("nen", KN, 2)) + net("tru", TRU),
  },
};
