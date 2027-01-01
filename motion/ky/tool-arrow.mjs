import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { yenDong } from "./chats.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
// ===== tool-arrow: kéo chuột vẽ mũi tên. Gốc ghim ở góc dưới trái như điểm vừa bấm =====
// Cả hình xoay quanh gốc (`tay`); thân luôn thẳng, dài ngắn bằng nét đứt (`than`, hình nghỉ là `yen`), tam giác (`dau`) trượt dọc thân. Mọi thứ chạy liền bằng transform.
const s = (n) => +n.toFixed(4), G = [3.6667, 20.3333], N = 16.9177, CAO = 6.6525, NUA = 3.3262, DU = 6, K = Math.SQRT1_2;
/** Từ (dọc thân, lệch phải) ra toạ độ khung. */
const P = (u, v = 0) => [G[0] + (u + v) * K, G[1] + (v - u) * K].map(s).join(" ");
const DAU = `M${P(N, -NUA)}L${P(N + CAO)} ${P(N, NUA)}Z`, YEN = `M${P(0)}L${P(N)}`, DAI = `M${P(0)}L${P(N + DU)}`;
/** r: quay quanh gốc (độ, dương là xuống phải); dai: thân dài thêm (âm là thu về gốc). Lúc động thân lùi 0,4 để đầu tròn không ló vào lòng tam giác. */
export const keoDau = (dur, { r, dai }) => {
  const L = doc("tx", dai, dur), op = yenDong(dur), M = [1, 2, dur - 3, dur - 2];
  const dau = khung(dur, "12 12", "tay", (t) => ({ tx: L(t) * K, ty: -L(t) * K }), M), than = { ...khung(dur, "12 12", "tay", (t) => ({ d: (1 - (N + L(t) - 0.4) / (N + DU)) / 1.01 }), M), op: op.dong };
  const T = (c) => net("yen", YEN, c) + net("than", DAI, c, AN), D = net("dau", DAU);
  return {
    spec: spec(dur, { tay: { o: G.join(" "), r }, yen: { o: "12 12", up: "tay", op: op.yen }, ...nhe({ dau, than }) }, { tron: true }),
    ve: { outline: T(2) + D, "outline-duo": T(1) + mo(0.3, mang("dau", DAU, 2)) + D, fill: T(2) + D + mang("dau", DAU), "fill-duo": mo(0.4, T(2)) + D + mang("dau", DAU) },
  };
};
export default {
  y: "Kéo chuột vẽ mũi tên: gốc ghim ở điểm vừa bấm, đầu mũi thu về sát gốc rồi được kéo vụt ra, vừa dài vừa quét một cung lớn xuống bên phải tìm hướng, lưỡng lự một chút, rồi hít phắt về đúng 45 độ, rung nhẹ rồi yên",
  ...keoDau(880, {
    r: "205S -12, 400S 22, 445S 23, 535S -3.5, 640S 1.5, 740S 0",
    dai: "205S -13.3, 400S -2.9, 445L -2.9, 535S .5, 640S 0",
  }),
};
