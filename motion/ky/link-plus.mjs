import { spec, net } from "./_dung.mjs";
import { veXich } from "./link-minus.mjs";
// Chị em của link-minus: dấu trừ thúc vào mắt trên làm cả dây văng một phía; dấu cộng bung ra thúc đúng khớp nối, nên dây gập khuỷu:
// hai mắt xoay ngược chiều nhau quanh hai đầu xa, khớp nối bị đẩy chéo xuống góc trống bên trái.
const DUR = 860, T = 308, CONG = "M19.0013 1.6667V8.3333M22.3347 5H15.668";
const gap = (r, qua, x, y) => { const m = (v, w) => `${T}L 0, 460O ${v}, 488L ${v}, 665G ${w}, 800G 0`; return { r: m(r, qua), tx: m(x, 0), ty: m(y, 0) }; };
export default {
  y: "Dấu cộng thu lại vặn ngược lấy đà, bật to xoay một phần tư vòng thúc vào khớp nối, dây xích gập khuỷu về góc dưới bên trái, rồi hai mắt duỗi thẳng lại",
  spec: spec(DUR, {
    dau: { o: "19.0013 5", deu: 90, r: "150O -28, 180L -28, 420S 97, 590G 87.5, 730G 90", s: "150O .82, 230L .82, 330S .95, 425O 1.17, 450L 1.17, 600G .96, 740G 1", tx: "150O .2, 230L .2, 415G -.5333, 450L -.5333, 600G .0667, 740G 0", ty: "150O -.1333, 180L -.1333, 410G .2, 440L .2, 600G 0" },
    // Hai mắt cùng nhịp để móc trong móc không bao giờ sát hơn 0,6.
    a: { o: "7.0667 8.4", ...gap(10, -1.8, -0.3333, 0.2) },
    b: { o: "15.6 16.9333", ...gap(-14, 2.4, -0.0667, 0.7333) },
  }, { tron: true }),
  ve: veXich((c) => net("dau", CONG, c)),
};
