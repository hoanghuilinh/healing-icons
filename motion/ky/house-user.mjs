import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
// Nhà tách ba phần như house.mjs (mái, tường co ngắn quanh y 14, nền), nên nét không dày mỏng khi mái bị đội lên.
const MAI = "M2.75 6.996c0-.313.146-.607.395-.796l5.25-3.99a1 1 0 0 1 1.21 0l5.25 3.99a1 1 0 0 1 .395.796", COT = "M2.75 6.996V14M15.25 6.996V14", NEN = "M2.75 14v.25a2 2 0 0 0 2 2h8.5a2 2 0 0 0 2-2V14";
const KM = "M10.06 1.363a1.75 1.75 0 0 0-2.119 0l-5.25 3.99A1.75 1.75 0 0 0 2 6.746V7.6h1v2h12v-2h1V6.746a1.75 1.75 0 0 0-.691-1.393z", KC = "M2 7h14v7.2H2z", KN = "M2 13.6v.65A2.75 2.75 0 0 0 4.75 17h8.5A2.75 2.75 0 0 0 16 14.25v-.65h-1V12H3v1.6z";
const tron = (r) => `M9 ${7.5 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}`;
const VAI = "M11.1011 14H6.89898C6.49228 14 6.10848 13.8013 5.87168 13.4683C5.63928 13.1407 5.57868 12.7207 5.70958 12.3453C6.19788 10.943 7.52009 10.0001 9.00009 10.0001C10.4801 10.0001 11.8023 10.943 12.2911 12.3458C12.4215 12.7208 12.3609 13.1407 12.1285 13.4684C11.8917 13.8014 11.5078 14 11.1011 14Z";
// Vai luôn cách đầu 0,92 (đúng khe lúc nghỉ), nên cúi sâu vẫn thấy rõ đầu và vai; ở bản Fill khe đó là vành trắng trong mặt nạ.
const nguoi = (c) => khoet(den("dau", tron(2.42)), mang("vai", VAI, c), "v") + mang("dau", tron(1.5), c);
const LO = den("vai", VAI) + `<path data-part="dau" fill="#fff" d="${tron(2.42)}"/>` + den("dau", tron(1.5));
// cao: mái nhấc (âm) hay lún (dương) bao nhiêu; tường co giãn theo đúng quãng đó.
const CAO = [[262, "L", 0], [420, "S", -0.95], [480, "L", -0.95], [615, "F", 0], [680, "O", 0.8], [805, "G", -0.08], [865, "G", 0]];
export default {
  y: "Người trong nhà thụp xuống rồi bật nhảy lên, đầu đội mái nhà nhấc theo, người rơi về chỗ thì mái sập xuống lún một nhịp",
  spec: spec(880, {
    dau: { o: "9 7.5", ty: "165O 1.25, 205L 1.25, 400S -1.9, 455L -1.9, 580F .1, 640O .7, 800G 0" },
    vai: { o: "9 14", ty: "165O .3, 205L .3, 400S -1.5, 455L -1.5, 580F .2, 800G 0", sy: "165O .84, 205L .84, 360S 1.06, 470L 1.06, 580F 1, 640O .9, 800G 1", sx: "165O 1.06, 205L 1.06, 360S .97, 470L .97, 580F 1, 640O 1.05, 800G 1" },
    mai: { o: "9 7", ty: CAO.map(([t, e, v]) => `${t}${e} ${v}`).join() },
    cot: { o: "9 14", sy: CAO.map(([t, e, v]) => `${t}${e} ${+(1 - v / 7.004).toFixed(4)}`).join() },
  }, { tron: true }),
  ve: {
    outline: net("cot", COT) + net("mai", MAI) + net("nen", NEN) + nguoi(2),
    "outline-duo": mo(0.3, mang("mai", MAI + "V9.5H2.75z", 2), mang("cot", "M2.75 6.85h12.5v7.35H2.75z", 2), mang("nen", NEN + "V12H2.75z", 2)) + net("cot", COT) + net("mai", MAI) + net("nen", NEN) + nguoi(1),
    fill: khoet(LO, mang("cot", KC) + mang("mai", KM) + mang("nen", KN)),
    "fill-duo": mo(0.4, mang("cot", KC, 2), mang("mai", KM, 2), mang("nen", KN, 2)) + nguoi(1),
  },
};
