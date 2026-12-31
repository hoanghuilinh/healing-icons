import { spec } from "./_dung.mjs";
import { truTim } from "./heart-2-minus.mjs";
import { nhanTheo, veNhan } from "./label-3-check.mjs";
// ---- Dùng chung cho tag-*: tấm nhãn chéo, lỗ xỏ dây ở góc trên trái (tâm TAG.tam), cùng một hình ở mọi icon tag-*; TAG = nhanDay(0), tag-check dùng nhanDay(-0.6667).
//   nhanTheo(DUR, TAG, { quay: TAG.tam, nhan: { r, tx, ty }, bp: {...}, dau: [["bộ phận", "đường vẽ"]...], nghi: [đầu nét ở mép dưới phải của dấu, đầu nét ở mép trên trái của dấu], khe }),
//   veNhan(TAG, { yen, ho, lo: TAG.lo }, dấu). Cách dùng đầy đủ ở đầu label-3-check.mjs.
//   phai, trai: hai nửa viền từ giữa cạnh dưới trái, một nửa vòng qua mũi, một nửa vòng qua góc có lỗ, gặp nhau ở giữa cạnh trên phải (dưới dấu). ----
const GOC = {
  tam: "8.3333 8.3333",
  phai: "M7.5 16.5L11.448 20.448C12.4893 21.4893 14.1773 21.4893 15.2187 20.448L20.448 15.2187C21.4893 14.1773 21.4893 12.4893 20.448 11.448L17 8",
  trai: "M7.5 16.5L3.7813 12.7813C3.2813 12.2813 3 11.6027 3 10.896L3 4.3333C3 3.5973 3.5973 3 4.3333 3L10.896 3C11.6027 3 12.2813 3.2813 12.7813 3.7813L17 8",
  nen: "M4.3333 3H10.896C11.6027 3 12.2813 3.2813 12.7813 3.7813L20.448 11.448C21.4893 12.4893 21.4893 14.1773 20.448 15.2187L15.2187 20.448C14.1773 21.4893 12.4893 21.4893 11.448 20.448L3.7813 12.7813C3.2813 12.2813 3 11.6027 3 10.896V4.3333C3 3.5973 3.5973 3 4.3333 3Z",
  khoi: "M13.3333 22.2272C12.3945 22.2272 11.4557 21.8697 10.7409 21.1549L3.0743 13.4883C2.3816 12.7956 2 11.8749 2 10.8959V4.3333C2 3.0469 3.0469 2 4.3333 2H10.8959C11.8751 2 12.7956 2.3815 13.4883 3.0743L21.1549 10.7409C22.5847 12.1707 22.5847 14.4961 21.1549 15.9259L15.9257 21.1551C15.2109 21.8699 14.2721 22.2272 13.3333 22.2272Z",
  lo: "M8.3333 10C9.2538 10 10 9.2538 10 8.3333C10 7.4129 9.2538 6.6667 8.3333 6.6667C7.4129 6.6667 6.6667 7.4129 6.6667 8.3333C6.6667 9.2538 7.4129 10 8.3333 10Z",
};
/** Nhãn chéo dời ngang x so với tag, tag-minus, tag-plus, tag-slash. */
export const nhanDay = (x) => Object.fromEntries(Object.entries(GOC).map(([k, d]) => [k, k === "tam" ? `${+(8.3333 + x).toFixed(4)} 8.3333` : d.replace(/([MLHVC])([^MLHVCZ]*)/g, (_, c, n) => c + n.match(/-?[\d.]+/g).map((v, i) => (c === "V" || (c !== "H" && i % 2) ? v : +(+v + x).toFixed(4))).join(" "))]));
export const TAG = nhanDay(0);

// ---- tag-minus: dấu trừ là cái dùi, đầu phải là tay cầm ("dui" quay quanh đó), nhãn là cái kẻng treo ----
const YEN = "M13.3861 4.3861L12.78 3.78C12.28 3.28 11.6013 2.9988 10.8947 2.9988H4.3333C3.5973 2.9988 3 3.5961 3 4.3321V10.8946C3 11.6013 3.2813 12.2801 3.7813 12.7801L11.448 20.4468C12.4893 21.4881 14.1773 21.4881 15.2187 20.4468L20.448 15.2176C21.4209 14.2447 21.4728 12.714 20.6277 11.6668";
/** Dùi gõ vào vai nhãn, bản trong khung và bản tự do dùng chung. ds: mốc [lúc, đường cong, đầu trái, đầu phải] của dấu trừ. */
export const goKeng = (dur, nhan, dui, ds) => {
  const T = truTim(ds, dur, { y: 7.6667, trai: 15.6667, phai: 22.3333 }), mang = Object.fromEntries(Object.entries(T.bp).map(([n, p]) => [n, { ...p, up: "dui" }]));
  return { T, bp: nhanTheo(dur, TAG, { quay: TAG.tam, nhan, bp: { dui: { o: "22.3333 7.6667", ...dui }, ...mang }, dau: T.dau, nghi: [[20.6277, 11.6668], [13.3861, 4.3861]] }) };
};
const DUR = 870, G = 265, { T, bp } = goKeng(DUR,
  { r: `${G}L 0, ${G + 125}O 19, ${G + 150}L 19, ${G + 310}G -6, ${G + 430}G 2, ${G + 530}G 0` },
  { r: `165S 25, 190L 25, ${G}F 0, ${G + 45}O -9, ${G + 130}L -9, ${G + 310}G 7, ${G + 430}G -1.5, ${G + 530}G 0` },
  [[0, "L", 15.6667, 22.3333], [165, "S", 16.4, 22.3333], [190, "L", 16.4, 22.3333], [G + 20, "F", 14.9, 22.3333], [G + 130, "L", 14.9, 22.3333], [G + 330, "G", 15.6667, 22.3333]]);
export default {
  y: "Dấu trừ là cái dùi, giơ đầu lên rồi gõ mạnh xuống vai tấm nhãn như gõ kẻng, nhãn văng đi quanh lỗ xỏ dây, đu về làm dùi nẩy lên, ngân thêm một nhịp nhỏ rồi treo yên",
  spec: spec(DUR, bp, { tron: true }),
  ve: veNhan(TAG, { yen: YEN, ho: T.ho, lo: TAG.lo }, T.ve),
};
