import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
// Nhà tách ba phần như house-minus (mái, tường co giãn quanh y 14, nền), nên nét không dày mỏng khi mái nhấp nhô.
const MAI = "M3.6667 8.9947c0-.4173.1947-.8093.5267-1.0613l7-5.32a1.3333 1.3333 0 0 1 1.6133 0l7 5.32a1.3333 1.3333 0 0 1 .5267 1.0613", COT = "M3.6667 8.9947V18.6667M20.3333 8.9947V18.6667", NEN = "M3.6667 18.6667v.3333a2.6667 2.6667 0 0 0 2.6667 2.6667h11.3333a2.6667 2.6667 0 0 0 2.6667-2.6667V18.6667";
const KM = "M13.4133 1.8173a2.3333 2.3333 0 0 0-2.8253 0l-7 5.32A2.3333 2.3333 0 0 0 2.6667 8.9947V10.1333h1.3333v2.6667h16v-2.6667h1.3333V8.9947a2.3333 2.3333 0 0 0-.9213-1.8573z", KC = "M2.6667 9.3333h18.6667v9.6H2.6667z", KN = "M2.6667 18.1333v.8667A3.6667 3.6667 0 0 0 6.3333 22.6667h11.3333A3.6667 3.6667 0 0 0 21.3333 19v-.8667h-1.3333V16H4v2.1333z";
const DOM = "M16.3164 12.7175L13.7904 11.8763L12.9487 9.3503C12.8125 8.9427 12.4304 8.6667 12.0001 8.6667C11.5698 8.6667 11.1876 8.9427 11.0516 9.3503L10.2099 11.8763L7.6839 12.7175C7.2756 12.8541 7.0002 13.2357 7.0002 13.6667C7.0002 14.0976 7.2756 14.4792 7.6839 14.6159L10.2099 15.4571L11.0516 17.9831C11.1877 18.3907 11.5698 18.6667 12.0001 18.6667C12.4304 18.6667 12.8127 18.3907 12.9487 17.9831L13.7904 15.4571L16.3164 14.6159C16.7247 14.4792 17 14.0976 17 13.6667C17 13.2357 16.7247 12.8541 16.3164 12.7175Z";
// Mái sụp theo lúc đốm tắt bớt, rồi bị ánh sáng thổi tung lên (dương là xuống); tường co giãn đúng quãng đó.
const CAO = [[50, "L", 0], [210, "O", 1.7333], [250, "L", 1.7333], [405, "S", -1.2], [465, "L", -1.2], [650, "G", .2], [800, "G", 0]];
export default {
  y: "Đốm sáng trong nhà thu nhỏ xoay ngược làm mái sụp theo, rồi bùng lên xoay một phần tư vòng thổi mái nhà bật cao, ánh sáng dịu thì mái hạ về chỗ",
  spec: spec(880, {
    // Đốm to nhất lúc đang chéo góc, cánh chỉ vào bốn góc nhà nên không chạm tường.
    dom: { o: "12 13.6667", deu: 90, s: "170O .5, 200G .5, 320S 1.18, 415G 1.08, 640G .95, 780G 1", r: "170O -15, 200G -15, 420S 97, 640G 88, 780G 90", ty: "170O .4, 200G .4, 320S -.3333, 410S -1, 465G -1, 650G .1333, 790G 0" },
    mai: { o: "12 8.9947", ty: CAO.map(([t, e, v]) => `${t}${e} ${v}`).join() },
    cot: { o: "12 18.6667", sy: CAO.map(([t, e, v]) => `${t}${e} ${+(1 - v / 9.672).toFixed(4)}`).join() },
  }, { tron: true }),
  ve: {
    outline: net("cot", COT) + net("mai", MAI) + net("nen", NEN) + mang("dom", DOM, 2),
    "outline-duo": mo(0.3, mang("mai", MAI + "V12.6667H3.6667z", 2), mang("cot", "M3.6667 8.8h16.6667v10.1333H3.6667z", 2), mang("nen", NEN + "V16H3.6667z", 2)) + net("cot", COT) + net("mai", MAI) + net("nen", NEN) + mang("dom", DOM),
    fill: khoet(den("dom", DOM), mang("cot", KC) + mang("mai", KM) + mang("nen", KN)),
    "fill-duo": mo(0.4, mang("cot", KC, 2), mang("mai", KM, 2), mang("nen", KN, 2)) + mang("dom", DOM),
  },
};
