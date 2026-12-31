import { spec, net, mang, AN } from "./_dung.mjs";
// ---- Dùng chung cho link-<dấu> có dấu ở góc trên phải (link-minus, link-plus): dây xích của link.mjs, thấp xuống nửa đơn vị ----
const A = "M12.1772 15.4755C12.5807 15.2615 12.9595 14.9844 13.2987 14.644L13.312 14.6307C15.1533 12.7893 15.1533 9.8053 13.312 7.964L10.412 5.064C8.5707 3.2227 5.5867 3.2227 3.7453 5.064L3.732 5.0773C1.8907 6.9187 1.8907 9.9027 3.732 11.744L4.7485 12.7605", B = "M10.4921 9.8579C10.0887 10.0719 9.7099 10.3489 9.3707 10.6893L9.3573 10.7027C7.516 12.544 7.516 15.528 9.3573 17.3693L12.2573 20.2693C14.0987 22.1107 17.0827 22.1107 18.924 20.2693L18.9373 20.256C20.7787 18.4147 20.7787 15.4307 18.9373 13.5893L17.9208 12.5728";
const NEN = "M18.92 13.5224L16.0408 10.6432C14.1992 8.8017 11.2135 8.8017 9.372 10.6432C7.5305 12.4847 7.5305 15.4705 9.372 17.312L12.2512 20.1912C14.0928 22.0328 17.0784 22.0328 18.92 20.1912C20.7616 18.3497 20.7616 15.364 18.92 13.5224Z";
/** Bốn style. Bộ phận: a mắt trên bên trái (mắt bị dấu chạm), b mắt dưới. dau(màu). */
export const veXich = (dau) => ({
  outline: net("b", B) + net("a", A) + dau(2),
  "outline-duo": mang("b", NEN, 2, 'opacity=".3"') + net("b", B) + net("a", A) + dau(1),
  fill: net("b", B) + net("a", A) + dau(2),
  "fill-duo": net("b", B) + net("a", A, 2, 'opacity=".4"') + dau(1),
});

const DUR = 880, DAI = 11.3333, YEN = "M22.3347 5H15.668", DONG = `M22.3347 5H${22.3347 - DAI}`;
// Như file-minus: lúc nghỉ là nét gốc; lúc động là một nét dài đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu. [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 15.668, 22.3347], [165, "O", 17.8667, 20.5333], [210, "G", 17.8667, 20.5333], [345, "F", 14.1333, 22.7333], [440, "O", 12.8, 22.8], [480, "G", 12.8, 22.8], [650, "G", 16.0667, 22.2], [785, "G", 15.668, 22.3347]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
export default {
  y: "Dấu trừ co ngắn rồi phóng dài sang trái thúc vào mắt xích trên, mắt trên bật ngả ra sau, mắt dưới bị kéo văng theo trễ hơn, rồi đung về chỗ",
  spec: spec(DUR, {
    tru: { o: "19 5", tx: theo((a, b) => b - 22.3347), d: theo((a, b) => 1 - (b - a) / DAI), op: `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0` },
    yen: { o: "19 5", op: `0L 1, 1L 0, ${DUR - 2}L 0, ${DUR - 1}L 1` },
    a: { o: "8.5333 9.8667", r: "325L 0, 450O -11, 485L -11, 665G 2.5, 805G 0", tx: "325L 0, 450O -.8267, 485L -.8267, 665G .2, 805G 0", ty: "325L 0, 450O 1.2667, 485L 1.2667, 665G -.2, 805G 0" },
    b: { o: "14.1333 15.4667", r: "340L 0, 475O -14, 503L -14, 687G 2.8, 823G 0", tx: "340L 0, 475O .4, 503L .4, 687G -.0667, 823G 0", ty: "340L 0, 475O 1.0667, 503L 1.0667, 687G -.16, 823G 0" },
  }, { tron: true }),
  ve: veXich((c) => net("yen", YEN, c) + net("tru", DONG, c, AN)),
};
