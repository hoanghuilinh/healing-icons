import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { pheu2 } from "./filter-2-minus.mjs";
const CONG = "M18.3333 14.3333V21M21.6667 17.6667H15", DUR = 880;
const than = pheu2(DUR, {
  voi: "315L 0, 440S .8, 475L .8, 645G -.1333, 790G 0", co: "315L 0, 445S .6667, 480L .6667, 645G -.1067, 790G 0",
  mieng: "330L 0, 485O 1.25, 510L 1.25, 670G -.22, 810G 0", ha: "330L 0, 485O .8667, 510L .8667, 670G -.16, 810G 0", vai: "330L 0, 485O -.5333, 510L -.5333, 670G 0",
}, { ve: (c) => net("dau", CONG, c), ho: netDen("ho", CONG, 6) });
// Ở góc chéo hai đầu dấu chĩa đúng vào hai đầu nét của vòi: đi qua góc chéo lúc còn nhỏ và né sang phải, tới góc thẳng mới to hết cỡ.
const quay = { o: "18.3333 17.6667", deu: 90, r: "150O -28, 180L -28, 420S 96, 600G 88.5, 740G 90", tx: "150O .6667, 325L .6667, 430G 0, 475L 0", ty: "150O .1333, 290L .1333, 430G .2, 475L .2, 640G 0" };
export default {
  y: "Dấu cộng thu lại vặn ngược lấy đà rồi bật to xoay một phần tư vòng, vành phễu há rộng ra và hạ xuống đón thêm, rồi khép về cỡ cũ",
  spec: spec(DUR, {
    ...than.bp, dau: { ...quay, s: "150O .82, 260L .82, 340S .92, 430O 1.18, 475L 1.18, 630G .96, 760G 1" },
    // Khoảng hở nở ít hơn dấu, để lúc dấu to nó không gặm vào thành dốc của phễu.
    ho: { ...quay, s: "150O .82, 280L .82, 390G 1.03, 475L 1.03, 630G .98, 760G 1" },
  }, { tron: true }),
  ve: than.ve,
};
