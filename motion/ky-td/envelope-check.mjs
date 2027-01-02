import { spec } from "./_td.mjs";
import goc from "../ky/envelope-check.mjs";
import { moc, dua, roi } from "./_vien.mjs";
import { thieuThu, hinhThu } from "./_thu.mjs";
const DUR = 960, HAI = thieuThu(10.892, 10.3933), TAM = [18.6667, 18.6667];
// Từ mốc đóng dấu (440 ms) phong bì và con dấu đi chung một đường, gốc xoay của phong bì là tâm dấu nên hai phần không lệch nhau.
const VE = "500O -4.1, 540L -4, 720G .5, 850G 0";
const than = { o: "18.6667 18.6667", tx: `110S .9, 300S -3.5, 440S -3.9, ${VE}`, r: "110S 1, 215S 5, 330S -2.5, 440S -1, 530O 7, 680F 0, 760G -1, 870G 0", ty: "440L 0, 500O .8, 660G 0" };
const dau = { o: "18.6667 18.6667", tx: `180L 0, 315S 1.9, ${roi(330, 440, 1.9, -3.9)}, ${VE}`, ty: "180L 0, 315S -1.5, 330L -1.5, 440G 0, 500O .8, 660G 0", r: "180L 0, 315S 14, 440G 0", s: "180L 1, 315S 1.05, 440F .94, 560O 1" };
const M = dua(DUR, dau);
export default {
  y: "Phong bì nhún rồi trượt vút sang trái đòi đi trước, nắp thư hé lên vì gió, con dấu lùi lại lấy đà bay đuổi theo, đóng phập vào góc làm phong bì nảy bổng mé trái, rồi kéo phong bì về chỗ",
  spec: spec(DUR, {
    than, dau,
    tich: { o: "18.6667 18.6667", up: "dau", d: "330L 0, 430G .12, 445L .12, 560O 0", s: "440L 1, 540O 1.1, 700G 1" },
    nap: { o: "12 7.6667", up: "than", ty: "130L 0, 270S -1.6, 430S -1.4, 470F .1333, 600G 0", sx: "130L 1, 270S .98, 430L .98, 470F 1" },
    napd: { o: "12 6.2667", up: "than", sy: "130L 1, 270S .73, 430S .77, 470F 1.02, 600G 1" },
    ...moc(DUR, HAI, than, null, (t) => { const c = M(t, TAM); return [[c, c]]; }, { ho: 8.2, v: 1.8 }),
  }, { tron: true }),
  ve: hinhThu(goc.ve, HAI),
};
