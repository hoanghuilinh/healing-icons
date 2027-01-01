import { spec, net, mang, mo } from "./_dung.mjs";
import { tenManh, veManh } from "./arrow-down-to-line.mjs";
/** Đổi một đoạn hình màu 1 sang màu 2. */
export const sangMau2 = (s) => s.replaceAll("<path data-part", '<path data-color="color-2" data-part').replaceAll('stroke="currentColor"', 'style="stroke:var(--hi-c2,currentColor)"').replaceAll('fill="currentColor"', 'style="fill:var(--hi-c2,currentColor)"');
/** Bốn style của mũi tên và ba vạch. VACH: { tên bộ phận: [nét, khối tô] }. */
export const veTang = (H, TEN, VACH) => {
  const T = veManh(H, TEN), V = (i, c) => Object.entries(VACH).map(([k, v]) => (i ? mang : net)(k, v[i], c)).join("");
  return { outline: V(0, 1) + sangMau2(T.outline), "outline-duo": V(0, 1) + T.outline, fill: V(1, 1) + sangMau2(T.fill), "fill-duo": mo(0.4, V(1, 2)) + T["fill-duo"] };
};
export const HINH = { mui: [12, 20.3333], huong: [0, 1], dai: 12.6667, toi: 18, canh: 6.1283 };
const TEN = [
  "m15.6267 15.2933-2.6267 2.6267V7.6667c0-.552-.448-1-1-1s-1 .448-1 1v10.252l-2.6267-2.6267c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l4.3333 4.3333c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4.3333-4.3333c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0Z",
  "M15.6267 15.2933 13 17.92V7.6667C13 7.1147 12.552 6.6667 12 6.6667 11.448 6.6667 11 7.1147 11 7.6667V17.9187L8.3733 15.292C7.9827 14.9013 7.3493 14.9013 6.9587 15.292 6.568 15.6827 6.568 16.316 6.9587 16.7067L11.292 21.04C11.4867 21.2347 11.7427 21.3333 11.9987 21.3333 12.2547 21.3333 12.5106 21.236 12.7053 21.04L17.0387 16.7067C17.4293 16.316 17.4293 15.6827 17.0387 15.292 16.648 14.9013 16.0147 14.9013 15.624 15.292L15.6267 15.2933Z",
];
const VACH = {
  tr: ["M20.3333 3.6667H3.6667", "M20.3333 2.6667H3.6667C3.1147 2.6667 2.6667 3.1147 2.6667 3.6667 2.6667 4.2187 3.1147 4.6667 3.6667 4.6667H20.3333C20.8853 4.6667 21.3333 4.2187 21.3333 3.6667 21.3333 3.1147 20.8853 2.6667 20.3333 2.6667Z"],
  ca: ["M8 10.3333H3.6667", "M9 10.3333C9 9.7813 8.552 9.3333 8 9.3333H3.6667C3.1147 9.3333 2.6667 9.7813 2.6667 10.3333 2.6667 10.8853 3.1147 11.3333 3.6667 11.3333H8C8.552 11.3333 9 10.8853 9 10.3333Z"],
  cb: ["M20.3333 10.3333H16", "M20.3333 9.3333H16C15.448 9.3333 15 9.7813 15 10.3333 15 10.8853 15.448 11.3333 16 11.3333H20.3333C20.8853 11.3333 21.3333 10.8853 21.3333 10.3333 21.3333 9.7813 20.8853 9.3333 20.3333 9.3333Z"],
};
/** Hai vạch ngắn là hai cánh cửa lật, bản lề ở đầu ngoài; goc: dãy mốc, dương là gập xuống. */
export const cuaLat = (goc) => ({ ca: { o: "3.6667 10.3333", r: goc }, cb: { o: "20.3333 10.3333", r: goc.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => `${-x}`) } });
const DUR = 900;
export default {
  y: "Mũi tên khép cánh luồn ngược lên tầng trên làm hai vạch ngắn hé lên rồi đóng lại, xoè cánh rơi thẳng xuyên qua, hai vạch bị đập gập xuống như cửa lật, bật ngược lên đung đưa rồi nằm ngang",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "240S -10.2, 280L -10.2, 425F 1, 465O 2.4, 530L 2.4, 690S -.5, 830S 0", duoi: "240S -2.05, 300L -2.05, 440F .5, 500O 2, 540L 2, 700S -.6, 840S 0", cup: "90S 18, 175L 18, 270S 0, 420L 0, 470O -6, 620S 0",
    }),
    tr: { o: "12 3.6667", ty: "60L 0, 210S -1.05, 330L -1.05, 460S .5, 560L .5, 700S 0" },
    ...cuaLat("45L 0, 122S -48, 165L -48, 262S 0, 298L 0, 356L 21, 414L 67, 446O 72, 505L 72, 628S -22, 718S 8, 795S -3, 865S 0"),
  }, { tron: true }),
  ve: veTang(HINH, TEN, VACH),
};
