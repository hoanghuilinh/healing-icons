import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
// Nhà tách ba phần như house-minus (mái, tường co giãn quanh y 14, nền), nên nét không dày mỏng khi mái nhấp nhô.
const MAI = "M2.75 6.746c0-.313.146-.607.395-.796l5.25-3.99a1 1 0 0 1 1.21 0l5.25 3.99a1 1 0 0 1 .395.796", COT = "M2.75 6.746V14M15.25 6.746V14", NEN = "M2.75 14v.25a2 2 0 0 0 2 2h8.5a2 2 0 0 0 2-2V14";
const KM = "M10.06 1.363a1.75 1.75 0 0 0-2.119 0l-5.25 3.99A1.75 1.75 0 0 0 2 6.746V7.6h1v2h12v-2h1V6.746a1.75 1.75 0 0 0-.691-1.393z", KC = "M2 7h14v7.2H2z", KN = "M2 13.6v.65A2.75 2.75 0 0 0 4.75 17h8.5A2.75 2.75 0 0 0 16 14.25v-.65h-1V12H3v1.6z";
const DOM = "M12.2373 9.5381L10.3428 8.9072L9.71149 7.0127C9.60939 6.707 9.32278 6.5 9.00008 6.5C8.67738 6.5 8.39068 6.707 8.28868 7.0127L7.65739 8.9072L5.76289 9.5381C5.45669 9.6406 5.25018 9.9268 5.25018 10.25C5.25018 10.5732 5.45669 10.8594 5.76289 10.9619L7.65739 11.5928L8.28868 13.4873C8.39078 13.793 8.67738 14 9.00008 14C9.32278 14 9.60949 13.793 9.71149 13.4873L10.3428 11.5928L12.2373 10.9619C12.5435 10.8594 12.75 10.5732 12.75 10.25C12.75 9.9268 12.5435 9.6406 12.2373 9.5381Z";
// Mái sụp theo lúc đốm tắt bớt, rồi bị ánh sáng thổi tung lên (dương là xuống); tường co giãn đúng quãng đó.
const CAO = [[50, "L", 0], [210, "O", 1.3], [250, "L", 1.3], [405, "S", -.9], [465, "L", -.9], [650, "G", .15], [800, "G", 0]];
export default {
  y: "Đốm sáng trong nhà thu nhỏ xoay ngược làm mái sụp theo, rồi bùng lên xoay một phần tư vòng thổi mái nhà bật cao, ánh sáng dịu thì mái hạ về chỗ",
  spec: spec(880, {
    // Đốm to nhất lúc đang chéo góc, cánh chỉ vào bốn góc nhà nên không chạm tường.
    dom: { o: "9 10.25", deu: 90, s: "170O .5, 200G .5, 320S 1.18, 415G 1.08, 640G .95, 780G 1", r: "170O -15, 200G -15, 420S 97, 640G 88, 780G 90", ty: "170O .3, 200G .3, 320S -.25, 410S -.75, 465G -.75, 650G .1, 790G 0" },
    mai: { o: "9 6.746", ty: CAO.map(([t, e, v]) => `${t}${e} ${v}`).join() },
    cot: { o: "9 14", sy: CAO.map(([t, e, v]) => `${t}${e} ${+(1 - v / 7.254).toFixed(4)}`).join() },
  }, { tron: true }),
  ve: {
    outline: net("cot", COT) + net("mai", MAI) + net("nen", NEN) + mang("dom", DOM, 2),
    "outline-duo": mo(0.3, mang("mai", MAI + "V9.5H2.75z", 2), mang("cot", "M2.75 6.6h12.5v7.6H2.75z", 2), mang("nen", NEN + "V12H2.75z", 2)) + net("cot", COT) + net("mai", MAI) + net("nen", NEN) + mang("dom", DOM),
    fill: khoet(den("dom", DOM), mang("cot", KC) + mang("mai", KM) + mang("nen", KN)),
    "fill-duo": mo(0.4, mang("cot", KC, 2), mang("mai", KM, 2), mang("nen", KN, 2)) + mang("dom", DOM),
  },
};
