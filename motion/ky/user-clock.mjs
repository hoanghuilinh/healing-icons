import { spec, mang, khoet, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { nguoi } from "./user-alert.mjs";
const DIA = "M14 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8", dia = (c) => khoet(netDen("gio", "M14 14L15.6191 14.665") + netDen("phut", "M14 14V12.25"), mang("dau", DIA, c), "k");
const DUR = 960, T = 500;
// Kim phút quét gần đều tay (mỗi khung dưới 21 độ) nên điểm giờ sớm hơn calendar-clock, người kịp phản ứng trước 65% thời lượng.
const [A, B, H] = [-18, 366, 0.22], toc = (u) => (u < H ? (u * u) / (2 * H) : u > 1 - H ? 1 - H - (1 - u) ** 2 / (2 * H) : u - H / 2) / (1 - H), em = (u) => 1 - (1 - u) ** 3, muot = (u) => u * u * (3 - 2 * u);
const quet = (a, b, c) => (t) => ({ r: t < 90 ? a * em(t / 90) : t < T + 10 ? a + (b - a) * toc((t - 90) / (T - 80)) : t < T + 180 ? b + (c - b) * muot((t - T - 10) / 170) : c });
const lui = `90O -.12, 300G -.4, ${T}L -.4, ${T + 90}O -.12, 840G -.12, 958.6G -.1, 959.3L 0`;
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, kim giờ nhích theo, đúng lúc điểm giờ thì mặt đồng hồ giật, người sực nhớ chúi đầu nhìn sang rồi đứng thẳng lại",
  spec: spec(DUR, {
    dau: { o: "14 14", s: `90O .9, 300G 1.06, ${T}L 1.06, ${T + 90}O .92, 740G 1`, tx: lui, ty: lui },
    phut: khung(DUR, "14 14", "dau", quet(A, B, 360)),
    gio: khung(DUR, "14 14", "dau", quet(-32, 4, 0)),
    than: { o: "9 17", r: `${T}L 0, ${T + 95}O 5, ${T + 145}L 5, 775G -.9, 910G 0` },
    vai: { o: "9 17", up: "than" },
    mat: { o: "9 4.5", up: "than", tx: `${T}L 0, ${T + 110}O 1, ${T + 155}L 1, 790G -.15, 915G 0`, ty: `${T}L 0, ${T + 110}O .3, ${T + 155}L .3, 790G 0` },
  }, { tron: true }),
  ve: nguoi({ vai: "M9.39769 9.7861C9.26439 9.7763 9.13589 9.7505 8.99999 9.7505C6.44899 9.7505 4.26099 11.2805 3.29099 13.4705C2.92599 14.2955 3.37799 15.2444 4.23799 15.5154C5.27449 15.8428 6.61528 16.1223 8.15898 16.2046", ho: den("dau", "M14 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11") }, dia),
};
