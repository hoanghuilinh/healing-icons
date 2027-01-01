import goc, { H, muot } from "../ky/circle-open-arrow-up-right.mjs";
import { vongTen } from "../ky/circle-open-arrow-down-left.mjs";
import { quay, deu } from "../ky/circle-dashed-clock.mjs";
import { spec, ghi } from "./_td.mjs";
const DUR = 1080, A = 190, B = 700;
// Con quay vừa quay vừa lượn một vòng hình giọt trên mặt bàn: rời chỗ lên phía trên phải, vòng xuống dưới rồi về từ bên trái.
const luon = (f) => ghi((t) => { const u = muot(Math.min(1, Math.max(0, (t - A) / (B - A)))); return 4.5 * Math.sin(Math.PI * u) * f(2 * Math.PI * u - 0.8); }, DUR);
export default {
  y: "Mũi tên rút đuôi vào giữa thành cây kim, vòng quay tít như con quay vừa quay vừa lượn một vòng quanh chỗ cũ, kim chao mạnh bên này bên kia, con quay về đúng chỗ thì khựng lại, kim chỉ đúng góc và cắm đuôi vào khe",
  spec: spec(DUR, vongTen(DUR, H, {
    mui: "160S .9, 770L .9, 890G -1.1, 935L -1.1, 1030G 0", duoi: "160S 3.7, 770L 3.7, 895G -1.3, 940L -1.3, 1030G 0",
    g1: "80S 18, 200L 18, 270S 10, 650L 10, 750S 18, 850L 18, 940G 0", g2: "150S 34, 210L 34, 290S 20, 650L 20, 750S 32, 860L 32, 970G 24.44", ranh: "120L 0, 180S 3, 898L 3, 932G 0",
    xoay: ghi(quay([[0, 0], [80, 0, muot], [190, -18, muot], [205, -18, muot], [690, 367, (u) => deu(u, 0.25)], [768, 360, muot], [DUR, 360, muot]]), DUR),
    nga: "80L 0, 195S -12, 380S 36, 530S -26, 650S 14, 768S 0", tx: luon(Math.cos), ty: luon(Math.sin),
  }), { tron: true }),
  ve: goc.ve,
};
