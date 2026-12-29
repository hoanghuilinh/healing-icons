import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { pheu2 } from "./filter-2-minus.mjs";
const CONG = "M13.75 10.75V15.75M16.25 13.25H11.25", DUR = 880;
const than = pheu2(DUR, {
  voi: "315L 0, 440S .6, 475L .6, 645G -.1, 790G 0", co: "315L 0, 445S .5, 480L .5, 645G -.08, 790G 0",
  mieng: "330L 0, 485O 1.25, 510L 1.25, 670G -.22, 810G 0", ha: "330L 0, 485O .65, 510L .65, 670G -.12, 810G 0", vai: "330L 0, 485O -.4, 510L -.4, 670G 0",
}, { ve: (c) => net("dau", CONG, c), ho: netDen("ho", CONG, 4.5) });
// Ở góc chéo hai đầu dấu chĩa đúng vào hai đầu nét của vòi: đi qua góc chéo lúc còn nhỏ và né sang phải, tới góc thẳng mới to hết cỡ.
const quay = { o: "13.75 13.25", deu: 90, r: "150O -28, 180L -28, 420S 96, 600G 88.5, 740G 90", tx: "150O .5, 325L .5, 430G 0, 475L 0", ty: "150O .1, 290L .1, 430G .15, 475L .15, 640G 0" };
export default {
  y: "Dấu cộng thu lại vặn ngược lấy đà rồi bật to xoay một phần tư vòng, vành phễu há rộng ra và hạ xuống đón thêm, rồi khép về cỡ cũ",
  spec: spec(DUR, {
    ...than.bp, dau: { ...quay, s: "150O .82, 260L .82, 340S .92, 430O 1.18, 475L 1.18, 630G .96, 760G 1" },
    // Khoảng hở nở ít hơn dấu, để lúc dấu to nó không gặm vào thành dốc của phễu.
    ho: { ...quay, s: "150O .82, 280L .82, 390G 1.03, 475L 1.03, 630G .98, 760G 1" },
  }, { tron: true }),
  ve: than.ve,
};
