import { spec } from "./_td.mjs";
import goc from "../ky/user-plus.mjs";
import { thieu, moc, dua, hinh } from "./_vien.mjs";
const DUR = 1000, HAI = thieu([16.2885, 14.236], [12.8587, 21.6285]);
const cong = { o: "19.6667 19.6667", deu: 90, r: "130O -18, 150L -18, 350S 96, 490G 88, 620G 90", s: "130O .94, 160L .94, 300G 1.15, 400L 1.15, 620G 1", tx: "130O 1, 160L 1, 320G -3.6, 370L -3.6, 560G .3, 680G 0", ty: "160L 0, 300G -1, 360L -1, 560G 0" };
const nguoi = { o: "12 22.6667", tx: "212L 0, 390O -7.6, 450L -7.6, 585S -3.5, 625L -3.5, 755S .3, 860G 0", ty: "470L 0, 520O -1.5, 585F 0, 635L 0, 690O -1.5, 755F 0", r: "212L 0, 390O 12, 450L 12, 585S -6, 625L -6, 755S 3, 870G 0" };
const vai = { o: "12 22.6667", up: "nguoi", sy: "585L 1, 620O .94, 670G 1, 755L 1, 800O .93, 890G 1" };
const M = dua(DUR, cong), d4 = [[16.3333, 19.6667], [23, 19.6667], [19.6667, 16.3333], [19.6667, 23]];
export default {
  y: "Dấu cộng xoay bung to húc vào vai, chân người bị hất trượt hẳn ra ngoài bên trái, thân ngả lại, rồi người lạch bạch bước hai bước về chỗ",
  spec: spec(DUR, {
    cong, nguoi, vai, dau: { o: "12 6", up: "nguoi", tx: "225L 0, 320O 1.2, 455G -.5, 560G .5, 700G -.3, 850G 0", ty: "585L 0, 630O .7, 690G 0, 755L 0, 805O .7, 900G 0" },
    ...moc(DUR, HAI, vai, nguoi, (t) => { const q = d4.map((p) => M(t, p)); return [[q[0], q[1]], [q[2], q[3]]]; }),
  }, { tron: true }),
  ve: hinh(goc.ve, HAI),
};
