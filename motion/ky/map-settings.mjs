import { spec, net, den } from "./_dung.mjs";
import { giay } from "./map-check.mjs";
import { tatNep, veHoYen } from "./map-refresh.mjs";
export const PHAI = 11.6204, DAY = 10.3615;
const C = 18.6667, n4 = (v) => +v.toFixed(4);
const RANG = Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `M${n4(C + 4.3333 * Math.sin(a))} ${n4(C - 4.3333 * Math.cos(a))}L${n4(C + 3 * Math.sin(a))} ${n4(C - 3 * Math.cos(a))}`; }).join(""), VANH = `M${C} 21.3333a2.6667 2.6667 0 1 0 0-5.3333a2.6667 2.6667 0 1 0 0 5.3333Z`;
/** Bánh răng vặn ngược A độ tới lúc T0 rồi quay trọn một vòng tới T1, tốc độ gần đều, mỗi khung dưới 15 độ (một phần ba bước răng). */
export const quayBanh = (T0, T1, ve, { A = -16, B = 366, N = 26, H = 0.1 } = {}) => {
  const toc = (u) => (u < H ? (u * u) / (2 * H) : u > 1 - H ? 1 - H - (1 - u) ** 2 / (2 * H) : u - H / 2) / (1 - H);
  return `${T0}O ${A}, ${Array.from({ length: N }, (_, i) => { const u = (i + 1) / N; return `${Math.round(T0 + (T1 - T0) * u)}L ${(A + (B - A) * toc(u)).toFixed(1)}`; }).join(", ")}, ${ve}G 360`;
};
const DIA = den("rang", `M${C} ${C - 6.1}a6.1 6.1 0 1 0 0 12.2a6.1 6.1 0 1 0 0-12.2`);
const DUR = 940, T0 = 110, T1 = 585;
export default {
  y: "Bánh răng vặn ngược lấy đà rồi quay trọn một vòng, răng ngoạm mép giấy cuốn tờ bản đồ vào từng nấc, mép trái chạy theo và các nếp gấp dồn sâu dần, bánh khớp lại thì nhả giấy bung ra phẳng",
  spec: spec(DUR, {
    ...tatNep(giay(DUR, { gap: 0.5, sau: 0.62, neo: 1, tre: 7, cho: 0, rut: { day: "240L 0, 435O 1.7, 600L 1.7, 740G 0", phai: "150L 0, 360O .7, 600L .7, 740G 0" }, phai: PHAI, day: DAY, nhip: [[T0, "O", -0.1], [150, "L", -0.1], [215, "O", 0.24], [265, "G", 0.2], [325, "O", 0.54], [375, "G", 0.49], [435, "O", 0.82], [480, "G", 0.77], [545, "O", 1], [T1, "L", 1], [705, "F", -0.05], [765, "O", -0.12], [870, "G", 0]] }), DUR),
    rang: { o: `${C} ${C}`, r: quayBanh(T0, T1, 735), s: "110O .9, 150L .9, 360G 1.03, 540G 1.03, 680G .97, 820G 1", tx: "2L -.16, 160L -.16, 360G -.32, 540G -.32, 720G -.16, 937L -.16, 939L 0", ty: "2L -.16, 160L -.16, 360G -.32, 540G -.32, 720G -.16, 937L -.16, 939L 0" },
  }, { tron: true }),
  ve: veHoYen({
    phai: PHAI, day: DAY, nep: 12.61, rutDay: true, ho: DIA, hoT: DIA,
    khuyet: "M30 12.2675H20.9243C20.3665 11.6756 19.546 11.3329 18.6667 11.3329C17.6289 11.3329 16.7144 11.8603 16.1757 12.6611C15.3181 12.4946 14.4032 12.7013 13.694 13.2874L13.4817 13.4813C12.7496 14.2136 12.4779 15.2292 12.6615 16.1753C11.9146 16.6776 11.4058 17.5069 11.3405 18.4581L10.7656 18.5885L8.6992 17.8004V30H30Z",
    khuyetT: "M30 12.7516H22.6667C22.1783 12.5917 21.6569 12.5604 21.1556 12.6579C20.6167 11.8588 19.7031 11.3333 18.6667 11.3333C17.6303 11.3333 16.7167 11.8588 16.1777 12.6579C15.2316 12.474 14.214 12.7484 13.4812 13.4812C12.7484 14.214 12.474 15.2316 12.6579 16.1777C11.8885 16.6967 11.3727 17.5631 11.3355 18.5519C11.3177 19.0215 11.4105 19.4939 11.6073 19.9208V30H30Z",
  }, (c) => net("rang", RANG, c) + net("rang", VANH, c)),
};
