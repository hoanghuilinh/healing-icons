import { spec, net, mang, mo } from "./_dung.mjs";
const MAI = "M2.75 6.746c0-.313.146-.607.395-.796l5.25-3.99a1 1 0 0 1 1.21 0l5.25 3.99a1 1 0 0 1 .395.796";
const COT = "M2.75 6.746V14M15.25 6.746V14", NEN = "M2.75 14v.25a2 2 0 0 0 2 2h8.5a2 2 0 0 0 2-2V14";
// Ba phần chồng mép 2 đơn vị (0,6 thì hở sọc mờ ở 16 đến 24 px), phần chồng lùi vào 1 đơn vị để cạnh ngoài không có khấc: mái, tường (co ngắn quanh y 14), nền. Nét không dày mỏng vì chỉ tường co, mái và nền giữ nguyên dáng.
const KM = "M10.06 1.363a1.75 1.75 0 0 0-2.119 0l-5.25 3.99A1.75 1.75 0 0 0 2 6.746V7.6h1v2h12v-2h1V6.746a1.75 1.75 0 0 0-.691-1.393z", KC = "M2 7h14v7.2H2z", KN = "M2 13.6v.65A2.75 2.75 0 0 0 4.75 17h8.5A2.75 2.75 0 0 0 16 14.25v-.65h-1V12H3v1.6z";
// Tường co tối đa 0,56 nhưng cả ngôi nhà vẫn cao 0,8 trở lên (luật co giãn 0,8 đến 1,2).
const TUONG = [[170, "O", 0.64], [340, "O", 0.74], [500, "G", 0.71], [610, "F", 0.68], [690, "O", 0.56], [850, "G", 1.03], [980, "G", 1]];
export default {
  y: "Nhà nhún xuống rồi nhảy lên khỏi mặt đất, nền chạm đất trước, mái nặng sụp xuống theo rồi tường đẩy mái về chỗ",
  spec: spec(1040, {
    root: { o: "9 17", ty: "170G 0, 360O -2.4, 460G -2.2, 610F 0", r: "170G 0, 360O -5, 610F 0", sx: "170O 1.04, 360O .96, 610F 1, 690O 1.06, 850G .99, 980G 1" },
    cot: { o: "9 14", sy: TUONG.map(([t, e, v]) => `${t}${e} ${v}`).join() },
    mai: { o: "9 6.746", ty: TUONG.map(([t, e, v]) => `${t}${e} ${+(7.254 * (1 - v)).toFixed(3)}`).join() },
  }),
  ve: {
    outline: net("cot", COT) + net("mai", MAI) + net("nen", NEN),
    "outline-duo": mo(0.3, mang("mai", MAI + "V9.5H2.75z", 2), mang("cot", "M2.75 6.6h12.5v7.6H2.75z", 2), mang("nen", NEN + "V12H2.75z", 2)) + net("cot", COT) + net("mai", MAI) + net("nen", NEN),
    fill: mang("cot", KC) + mang("mai", KM) + mang("nen", KN),
    "fill-duo": mo(0.4, mang("cot", KC, 2), mang("mai", KM, 2), mang("nen", KN, 2)),
  },
};
