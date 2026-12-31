import { spec, net, mang, mo } from "./_dung.mjs";
const MAI = "M3.6667 8.9947c0-.4173.1947-.8093.5267-1.0613l7-5.32a1.3333 1.3333 0 0 1 1.6133 0l7 5.32a1.3333 1.3333 0 0 1 .5267 1.0613";
const COT = "M3.6667 8.9947V18.6667M20.3333 8.9947V18.6667", NEN = "M3.6667 18.6667v.3333a2.6667 2.6667 0 0 0 2.6667 2.6667h11.3333a2.6667 2.6667 0 0 0 2.6667-2.6667V18.6667";
// Ba phần chồng mép 2 đơn vị (0,6 thì hở sọc mờ ở 16 đến 24 px), phần chồng lùi vào 1 đơn vị để cạnh ngoài không có khấc: mái, tường (co ngắn quanh y 14), nền. Nét không dày mỏng vì chỉ tường co, mái và nền giữ nguyên dáng.
const KM = "M13.4133 1.8173a2.3333 2.3333 0 0 0-2.8253 0l-7 5.32A2.3333 2.3333 0 0 0 2.6667 8.9947V10.1333h1.3333v2.6667h16v-2.6667h1.3333V8.9947a2.3333 2.3333 0 0 0-.9213-1.8573z", KC = "M2.6667 9.3333h18.6667v9.6H2.6667z", KN = "M2.6667 18.1333v.8667A3.6667 3.6667 0 0 0 6.3333 22.6667h11.3333A3.6667 3.6667 0 0 0 21.3333 19v-.8667h-1.3333V16H4v2.1333z";
// Tường co tối đa 0,56 nhưng cả ngôi nhà vẫn cao 0,8 trở lên (luật co giãn 0,8 đến 1,2).
const TUONG = [[170, "O", 0.64], [340, "O", 0.74], [500, "G", 0.71], [610, "F", 0.68], [690, "O", 0.56], [850, "G", 1.03], [980, "G", 1]];
export default {
  y: "Nhà nhún xuống rồi nhảy lên khỏi mặt đất, nền chạm đất trước, mái nặng sụp xuống theo rồi tường đẩy mái về chỗ",
  spec: spec(1040, {
    root: { o: "12 22.6667", ty: "170G 0, 360O -3.2, 460G -2.9333, 610F 0", r: "170G 0, 360O -5, 610F 0", sx: "170O 1.04, 360O .96, 610F 1, 690O 1.06, 850G .99, 980G 1" },
    cot: { o: "12 18.6667", sy: TUONG.map(([t, e, v]) => `${t}${e} ${v}`).join() },
    mai: { o: "12 8.9947", ty: TUONG.map(([t, e, v]) => `${t}${e} ${+(9.672 * (1 - v)).toFixed(3)}`).join() },
  }),
  ve: {
    outline: net("cot", COT) + net("mai", MAI) + net("nen", NEN),
    "outline-duo": mo(0.3, mang("mai", MAI + "V12.6667H3.6667z", 2), mang("cot", "M3.6667 8.8h16.6667v10.1333H3.6667z", 2), mang("nen", NEN + "V16H3.6667z", 2)) + net("cot", COT) + net("mai", MAI) + net("nen", NEN),
    fill: mang("cot", KC) + mang("mai", KM) + mang("nen", KN),
    "fill-duo": mo(0.4, mang("cot", KC, 2), mang("mai", KM, 2), mang("nen", KN, 2)),
  },
};
