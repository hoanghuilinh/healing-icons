import { spec, net, den } from "./_dung.mjs";
import { bieuDo, veChart } from "./square-chart-heart.mjs";
export const O = { x: -0.6667, tren: 10.2525, phai: 14 };
const RANG = "M18.3333 1.3333V2.6667M21.3975 2.6025L20.4547 3.5453M22.6667 5.6667H21.3333M21.3975 8.7308L20.4547 7.788M18.3333 10V8.6667M15.2692 8.7308L16.212 7.788M14 5.6667H15.3333M15.2692 2.6025L16.212 3.5453", VANH = "M18.3333 8.3333a2.6667 2.6667 0 1 0 0-5.3333a2.6667 2.6667 0 1 0 0 5.3333Z";
// Góc khuyết lúc nghỉ có múi quanh từng răng nên gắn với khung, không quay; một đĩa trơn đi cùng bánh răng giữ khoảng hở khi bánh phồng.
const BK = 6.4333, DIA = `M18.3333 ${5.6667 - BK}a${BK} ${BK} 0 1 0 0 ${2 * BK}a${BK} ${BK} 0 1 0 0-${2 * BK}Z`;
const MUI = "C11 6.7027 11.5253 7.6173 12.324 8.156C12.1413 9.1013 12.4147 10.1187 13.148 10.852C13.8813 11.5853 14.8987 11.8587 15.844 11.676C16.3827 12.4747 17.2973 13 18.3333 13";
/** Bánh răng vặn ngược rồi quay trọn một vòng, tốc độ gần đều, mỗi khung dưới 15 độ (một phần ba bước răng). */
export const quay = ({ T0, T1, A = -16, B = 366, H = 0.12, ve }) => { const N = 26, toc = (u) => (u < H ? (u * u) / (2 * H) : u > 1 - H ? 1 - H - (1 - u) ** 2 / (2 * H) : u - H / 2) / (1 - H); return `${T0 - 30}O ${A}, ${T0}L ${A}, ${Array.from({ length: N }, (_, i) => { const u = (i + 1) / N; return `${Math.round(T0 + (T1 - T0) * u)}L ${(A + (B - A) * toc(u)).toFixed(1)}`; }).join(", ")}, ${ve}G 360`; };
/** Mỗi cột một dãy bậc: cứ một nấc (cách `buoc` ms) lại nhảy một bậc rồi khựng; vặn hết vòng thì về số cũ. */
export const nac = (bac, { buoc, nhay = 54 }, ket) => bac.map((v) => [...v.flatMap((h, i) => [[i * buoc + 1, "L", i ? v[i - 1] : 0], [i * buoc + nhay, "O", h]]), ...ket.map(([t, e, k]) => [v.length * buoc + t, e, k * Math.sign(v[1]) * (v[1] < -4 ? 0.15 : 1)])]);
const DUR = 960, T0 = 140, T1 = 640, S = 185, BUOC = 114, X = T1 - S;
export default {
  y: "Bánh răng vặn ngược lấy đà rồi quay trọn một vòng như núm chỉnh, cứ hai răng thì ba cột nhảy một bậc rồi khựng, cột trái leo dần lên trong khi cột giữa tụt dần xuống rồi đổi chiều, vặn hết vòng thì cả ba khớp về đúng số cũ",
  spec: spec(DUR, {
    ...bieuDo(DUR, {
      ...O, cham: S, cao: [1, 1, 1], nhip: nac([[1.7, 3.3, 2, 0.4], [-2.6, -5.4, -3.2, -0.8], [-1, -1.9, -1.1, -0.2]], { buoc: BUOC }, [[60, "O", -0.45], [190, "G", 0.1], [270, "G", 0]]),
      nghieng: -2.6, keo: [0.35, 0], nhipK: [[56, "O", 0.65], [115, "L", 0.55], [170, "O", 1.1], [229, "L", 1], [284, "O", 0.7], [343, "L", 0.6], [398, "O", 0.2], [457, "L", 0.15], [X + 60, "O", -0.35], [X + 190, "G", 0.1], [X + 270, "G", 0]],
      rut: { tren: `150L 0, 300O .8, ${T1 - 40}L .8, ${T1 + 90}G 0`, phai: `180L 0, 330O .6, ${T1 - 40}L .6, ${T1 + 90}G 0` },
    }),
    rang: { o: "18.3333 5.6667", r: quay({ T0, T1, ve: 780 }), s: `${T0 - 30}O .88, ${T0}L .88, 330G 1.08, 560G 1.08, 700G .97, 830G 1`, tx: `${T0}L 0, 330G -.25, 560G -.25, 740G 0`, ty: `${T0}L 0, 330G .25, 560G .25, 740G 0` },
  }, { tron: true }),
  ve: veChart({
    ...O, ho: den("rang", DIA), khuyet: `M10.8079 4.3333C10.9961 4.3333 11.1791 4.63 11.1309 4.7872C11.0457 5.0653 11 5.3609 11 5.6667${MUI}H30V0H10.8079Z`, khuyetT: `M12.1142 3.3333C11.4346 3.8833 11 4.7242 11 5.6667${MUI}C18.684 13 19.0205 12.9398 19.3333 12.8293H30V0H12.1142Z`,
  }, (c) => net("rang", RANG, c) + net("rang", VANH, c)),
};
