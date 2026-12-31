import { spec, mang, khoet, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { nguoi } from "./user-alert.mjs";
const DIA = "M18.6667 13.3333a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", dia = (c) => khoet(netDen("gio", "M18.6667 18.6667L20.8255 19.5533") + netDen("phut", "M18.6667 18.6667V16.3333"), mang("dau", DIA, c), "k");
const DUR = 960, T = 500;
// Kim phút quét gần đều tay (mỗi khung dưới 21 độ) nên điểm giờ sớm hơn calendar-clock, người kịp phản ứng trước 65% thời lượng.
const [A, B, H] = [-18, 366, 0.22], toc = (u) => (u < H ? (u * u) / (2 * H) : u > 1 - H ? 1 - H - (1 - u) ** 2 / (2 * H) : u - H / 2) / (1 - H), em = (u) => 1 - (1 - u) ** 3, muot = (u) => u * u * (3 - 2 * u);
const quet = (a, b, c) => (t) => ({ r: t < 90 ? a * em(t / 90) : t < T + 10 ? a + (b - a) * toc((t - 90) / (T - 80)) : t < T + 180 ? b + (c - b) * muot((t - T - 10) / 170) : c });
const lui = `90O -.16, 300G -.5333, ${T}L -.5333, ${T + 90}O -.16, 840G -.16, 958.6G -.1333, 959.3L 0`;
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, kim giờ nhích theo, đúng lúc điểm giờ thì mặt đồng hồ giật, người sực nhớ chúi đầu nhìn sang rồi đứng thẳng lại",
  spec: spec(DUR, {
    dau: { o: "18.6667 18.6667", s: `90O .9, 300G 1.06, ${T}L 1.06, ${T + 90}O .92, 740G 1`, tx: lui, ty: lui },
    phut: khung(DUR, "18.6667 18.6667", "dau", quet(A, B, 360)),
    gio: khung(DUR, "18.6667 18.6667", "dau", quet(-32, 4, 0)),
    than: { o: "12 22.6667", r: `${T}L 0, ${T + 95}O 5, ${T + 145}L 5, 775G -.9, 910G 0` },
    vai: { o: "12 22.6667", up: "than" },
    mat: { o: "12 6", up: "than", tx: `${T}L 0, ${T + 110}S 1.3333, ${T + 155}L 1.3333, 790G -.2, 915G 0`, ty: `${T}L 0, ${T + 110}S .4, ${T + 155}L .4, 790G 0` },
  }, { tron: true }),
  ve: nguoi({ vai: "M12.5303 13.0481C12.3525 13.0351 12.1812 13.0007 12 13.0007C8.5987 13.0007 5.6813 15.0407 4.388 17.9607C3.9013 19.0607 4.504 20.3259 5.6507 20.6872C7.0327 21.1237 8.8204 21.4964 10.8786 21.6061", ho: den("dau", "M18.6667 11.3333a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667") }, dia),
};
