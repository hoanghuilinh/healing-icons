import { spec, net, mang, AN } from "./_dung.mjs";
// ---- Dùng chung cho link-<dấu> có dấu ở góc trên phải (link-minus, link-plus): dây xích của link.mjs, thấp xuống nửa đơn vị ----
const A = "M9.13289 11.6066C9.43549 11.4461 9.71959 11.2383 9.97399 10.983L9.98399 10.973C11.365 9.59199 11.365 7.35399 9.98399 5.97299L7.80899 3.79799C6.42799 2.41699 4.18999 2.41699 2.80899 3.79799L2.79899 3.80799C1.41799 5.18899 1.41799 7.42699 2.79899 8.80799L3.56139 9.57039", B = "M7.86909 7.3934C7.56649 7.5539 7.28239 7.7617 7.02799 8.017L7.01799 8.027C5.63699 9.408 5.63699 11.646 7.01799 13.027L9.19299 15.202C10.574 16.583 12.812 16.583 14.193 15.202L14.203 15.192C15.584 13.811 15.584 11.573 14.203 10.192L13.4406 9.4296";
const NEN = "M14.19 10.1418L12.0306 7.98241C10.6494 6.60126 8.41014 6.60126 7.02899 7.98241C5.64784 9.36356 5.64784 11.6029 7.02899 12.984L9.18841 15.1434C10.5696 16.5246 12.8088 16.5246 14.19 15.1434C15.5712 13.7623 15.5712 11.523 14.19 10.1418Z";
/** Bốn style. Bộ phận: a mắt trên bên trái (mắt bị dấu chạm), b mắt dưới. dau(màu). */
export const veXich = (dau) => ({
  outline: net("b", B) + net("a", A) + dau(2),
  "outline-duo": mang("b", NEN, 2, 'opacity=".3"') + net("b", B) + net("a", A) + dau(1),
  fill: net("b", B) + net("a", A) + dau(2),
  "fill-duo": net("b", B) + net("a", A, 2, 'opacity=".4"') + dau(1),
});

const DUR = 880, DAI = 8.5, YEN = "M16.751 3.75H11.751", DONG = `M16.751 3.75H${16.751 - DAI}`;
// Như file-minus: lúc nghỉ là nét gốc; lúc động là một nét dài đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu. [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 11.751, 16.751], [165, "O", 13.4, 15.4], [210, "G", 13.4, 15.4], [345, "F", 10.6, 17.05], [440, "O", 9.6, 17.1], [480, "G", 9.6, 17.1], [650, "G", 12.05, 16.65], [785, "G", 11.751, 16.751]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
export default {
  y: "Dấu trừ co ngắn rồi phóng dài sang trái thúc vào mắt xích trên, mắt trên bật ngả ra sau, mắt dưới bị kéo văng theo trễ hơn, rồi đung về chỗ",
  spec: spec(DUR, {
    tru: { o: "14.25 3.75", tx: theo((a, b) => b - 16.751), d: theo((a, b) => 1 - (b - a) / DAI), op: `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0` },
    yen: { o: "14.25 3.75", op: `0L 1, 1L 0, ${DUR - 2}L 0, ${DUR - 1}L 1` },
    a: { o: "6.4 7.4", r: "325L 0, 450O -11, 485L -11, 665G 2.5, 805G 0", tx: "325L 0, 450O -.62, 485L -.62, 665G .15, 805G 0", ty: "325L 0, 450O .95, 485L .95, 665G -.15, 805G 0" },
    b: { o: "10.6 11.6", r: "340L 0, 475O -14, 503L -14, 687G 2.8, 823G 0", tx: "340L 0, 475O .3, 503L .3, 687G -.05, 823G 0", ty: "340L 0, 475O .8, 503L .8, 687G -.12, 823G 0" },
  }, { tron: true }),
  ve: veXich((c) => net("yen", YEN, c) + net("tru", DONG, c, AN)),
};
