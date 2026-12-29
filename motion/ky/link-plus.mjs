import { spec, net } from "./_dung.mjs";
import { veXich } from "./link-minus.mjs";
// Chị em của link-minus: dấu trừ thúc vào mắt trên làm cả dây văng một phía; dấu cộng bung ra thúc đúng khớp nối, nên dây gập khuỷu:
// hai mắt xoay ngược chiều nhau quanh hai đầu xa, khớp nối bị đẩy chéo xuống góc trống bên trái.
const DUR = 860, T = 308, CONG = "M14.251 1.25V6.25M16.751 3.75H11.751";
const gap = (r, qua, x, y) => { const m = (v, w) => `${T}L 0, 460O ${v}, 488L ${v}, 665G ${w}, 800G 0`; return { r: m(r, qua), tx: m(x, 0), ty: m(y, 0) }; };
export default {
  y: "Dấu cộng thu lại vặn ngược lấy đà, bật to xoay một phần tư vòng thúc vào khớp nối, dây xích gập khuỷu về góc dưới bên trái, rồi hai mắt duỗi thẳng lại",
  spec: spec(DUR, {
    dau: { o: "14.251 3.75", deu: 90, r: "150O -28, 180L -28, 420S 97, 590G 87.5, 730G 90", s: "150O .82, 230L .82, 330S .95, 425O 1.17, 450L 1.17, 600G .96, 740G 1", tx: "150O .15, 230L .15, 415G -.4, 450L -.4, 600G .05, 740G 0", ty: "150O -.1, 180L -.1, 410G .15, 440L .15, 600G 0" },
    // Hai mắt cùng nhịp để móc trong móc không bao giờ sát hơn 0,6.
    a: { o: "5.3 6.3", ...gap(10, -1.8, -0.25, 0.15) },
    b: { o: "11.7 12.7", ...gap(-14, 2.4, -0.05, 0.55) },
  }, { tron: true }),
  ve: veXich((c) => net("dau", CONG, c)),
};
